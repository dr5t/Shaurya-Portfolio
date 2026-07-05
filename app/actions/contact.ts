"use server";

export async function submitContactForm(formData: FormData) {
  try {
    // The access key is pulled directly from the server environment
    // It is never exposed to the client browser
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.error("Missing WEB3FORMS_ACCESS_KEY on server");
      return { success: false, message: "Server configuration error" };
    }

    // Convert read-only FormData into a plain object
    const object = Object.fromEntries(formData);
    // Add the access key securely
    object.access_key = accessKey;
    const json = JSON.stringify(object);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Server Action Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}
