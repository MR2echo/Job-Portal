import { Webhook } from "svix";
import User from "../models/User.js";

// API Controller Function to manage Clerk User With database:
 
export const clerkWebhooks = async (req, res) => {
  try {
    // create a Svix webhook instance with clerk webhook secret
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // verify the request with svix
    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // destructure the request body
    const { type, data } = req.body;

    // switch cases for different types of events
    switch (type) {
      case "user.created": {
        const UserData = {
          _id: data.id,
          name: data.first_name + " " + data.last_name,
          email: data.email_addresses[0].email_address,
          image: data.image_url,
          resume: "",
        };
        await User.create(UserData);
        res.JSON({ message: "User created successfully" });
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        res.JSON({ message: "User deleted successfully" });
        break;
      }

      case "user.updated": {
        const UserData = {
          name: data.first_name + " " + data.last_name,
          email: data.email_addresses[0].email_address,
          image: data.image_url,
        };
        await User.findByIdAndUpdate(data.id, UserData);
        res.JSON({ message: "User updated successfully" });
        break;
      }

      default:
        break;
    }
  } catch (error) {
    console.error("Error handling webhook:", error);
    res.status(400).JSON({ message: "Webhook Error" });
  }
};



// export default manageClerkUser;
export default clerkWebhooks;