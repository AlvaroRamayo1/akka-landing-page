"use server"

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name")
  const email = formData.get("email")
  const challenge = formData.get("challenge")
  const token = formData.get("cf-turnstile-response")

  if (!token) {
    return { error: "Por favor, completa el captcha." }
  }

  // 1. Verify Turnstile token
  const verifyResponse = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY || "",
        response: token as string,
      }),
    }
  )

  const verifyData = await verifyResponse.json()

  if (!verifyData.success) {
    return { error: "Verificación de captcha fallida. Intenta nuevamente." }
  }

  // 2. Submit to formsubmit.co
  try {
    const formSubmitResponse = await fetch(
      "https://formsubmit.co/ajax/alvaro.ramayo@akka.com.ar",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Nombre: name,
          Email: email,
          Desafío: challenge,
          _subject: `Nuevo desafío de ${name}`,
        }),
      }
    )

    if (!formSubmitResponse.ok) {
      throw new Error("Error al enviar a FormSubmit")
    }

    return { success: true }
  } catch (error) {
    console.error("Error al enviar el formulario", error)
    return { error: "Hubo un problema al enviar el formulario. Intenta de nuevo más tarde." }
  }
}
