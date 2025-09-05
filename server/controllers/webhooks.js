import { Webhook } from "svix";
import User from "../models/User.js";

// API Controller Function to manage Clerk User With database:

export const clerkWebhooks = async (req, res) => {
  try {
    // Parse the raw body
    const payload = JSON.parse(req.body.toString());

    // create a Svix webhook instance with clerk webhook secret
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // verify the request with svix
    await whook.verify(req.body, {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // destructure the request body
    const { type, data } = payload;

    console.log("Webhook type:", type);
    console.log("Webhook data:", data);

    // switch cases for different types of events
    switch (type) {
      case "user.created": {
        if (!data.id || !data.first_name || !data.last_name || !data.email_addresses || !data.email_addresses[0] || !data.image_url) {
          console.error("Missing required data in webhook:", data);
          res.status(400).json({ message: "Missing required user data" });
          break;
        }
        const UserData = {
          _id: data.id,
          name: data.first_name + " " + data.last_name,
          email: data.email_addresses[0].email_address,
          image: data.image_url,
          resume: "",
        };
        console.log("UserData to create:", UserData);
        await User.create(UserData);
        res.json({ message: "User created successfully" });
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        res.json({ message: "User deleted successfully" });
        break;
      }

      case "user.updated": {
        const UserData = {
          name: data.first_name + " " + data.last_name,
          email: data.email_addresses[0].email_address,
          image: data.image_url,
        };
        await User.findByIdAndUpdate(data.id, UserData);
        res.json({ message: "User updated successfully" });
        break;
      }

      default:
        break;
    }
  } catch (error) {
    console.error("Error handling webhook:", error);
    res.status(400).json({ message: "Webhook Error" });
  }
};

// export default manageClerkUser;
export default clerkWebhooks;
