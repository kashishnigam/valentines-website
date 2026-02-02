import { supabase } from "./supabase.js";

function getUserFingerprint() {
    let uid = localStorage.getItem("valentine_uid");
    if (!uid) {
        uid = crypto.randomUUID();
        localStorage.setItem("valentine_uid", uid);
    }
    return uid;
}

document.addEventListener("DOMContentLoaded", async () => {
    const uid = getUserFingerprint();

    const { error } = await supabase
        .from("valentine_responses")
        .upsert(
            {
                user_fingerprint: uid,
                visit_count: 1,
                last_seen: new Date().toISOString()
            },
            {
                onConflict: "user_fingerprint",
                ignoreDuplicates: false
            }
        )
        .select();

    if (error) {
        console.error("Visit counter error:", error);
    }
});
