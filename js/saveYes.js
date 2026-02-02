import { supabase } from "./supabase.js";

function getUserFingerprint() {
    let uid = localStorage.getItem("valentine_uid");
    if (!uid) {
        uid = crypto.randomUUID();
        localStorage.setItem("valentine_uid", uid);
    }
    return uid;
}

document.addEventListener("DOMContentLoaded", () => {
    const submitBtn = document.getElementById("submitDetails");

    if (!submitBtn) {
        console.error("Submit button not found");
        return;
    }

    submitBtn.addEventListener("click", async () => {
        const name = document.getElementById("nameInput").value.trim();
        const email = document.getElementById("emailInput").value.trim();

        if (!name || !email) {
            alert("Please fill both fields 💖");
            return;
        }

        const uid = getUserFingerprint();

        // 🔥 THIS IS THE PART YOU WERE ASKING ABOUT
        const { data, error } = await supabase
            .from("valentine_responses")
            .upsert(
                {
                    name,
                    email,
                    said_yes: true,
                    yes_time: new Date().toISOString(),
                    user_fingerprint: uid
                },
                {
                    onConflict: "user_fingerprint",
                    returning: "minimal"
                }
            );

        if (error) {
            console.error("Supabase error:", error);
            alert(error.message);
            return;
        }

        // Success 🎉
        document.getElementById("nameModal").style.display = "none";
        alert("Saved forever 💖");
    });
});
