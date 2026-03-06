const nodemailer = require("nodemailer");
const validator = require("validator");

// ================= SMTP TRANSPORT =================

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});


// ================= HTML TEMPLATE BUILDER =================

function buildTemplate(title, data) {

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#ccc;padding:40px">

    <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e9ecf3">

      <!-- Header -->
      <div style="background:#0f172a;padding:30px;text-align:center">

        <img src="https://api.flowdesq.com/img/logo_white.png"
             width="170"
             style="margin-bottom:10px"/>

        <div style="color:#cbd5f5;font-size:14px">
          Experience the future of workforce productivity with zero hassle
        </div>

      </div>


      <!-- Body -->
      <div style="padding:30px">

        <h2 style="margin:0 0 20px 0;color:#111827">
          ${title}
        </h2>

        <table style="width:100%;border-collapse:collapse;font-size:15px">

          <tr>
            <td style="padding:12px;border-bottom:1px solid #eef1f6;width:140px;color:#6b7280">
              Name
            </td>

            <td style="padding:12px;border-bottom:1px solid #eef1f6;color:#111827">
              ${validator.escape(data.name)}
            </td>
          </tr>

          <tr>
            <td style="padding:12px;border-bottom:1px solid #eef1f6;color:#6b7280">
              Email
            </td>

            <td style="padding:12px;border-bottom:1px solid #eef1f6">
              <a href="mailto:${validator.escape(data.email)}"
                 style="color:#2563eb;text-decoration:none">
                 ${validator.escape(data.email)}
              </a>
            </td>
          </tr>

          <tr>
            <td style="padding:12px;border-bottom:1px solid #eef1f6;color:#6b7280">
              Phone
            </td>

            <td style="padding:12px;border-bottom:1px solid #eef1f6;color:#111827">
              ${validator.escape(data.phone)}
            </td>
          </tr>

          <tr>
            <td style="padding:12px;color:#6b7280;vertical-align:top">
              Message
            </td>

            <td style="padding:12px;color:#111827">
              ${validator.escape(data.message)}
            </td>
          </tr>

        </table>

      </div>


      <!-- Footer -->
      <div style="background:#f8fafc;padding:20px;text-align:center;font-size:12px;color:#6b7280">

        This message was sent from the <b>FlowDesq website</b>.<br/>

        © ${new Date().getFullYear()} FlowDesq. All rights reserved.

      </div>

    </div>

  </div>
  `;
}


// ================= CONTACT MAIL =================

exports.sendContactMail = async (data) => {

  const html = buildTemplate("New Contact Request", data);

  await transporter.sendMail({
    from: `"FlowDesq Website" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL,
    replyTo: data.email,
    subject: "New Contact Request - FlowDesq",
    html
  });

};


// ================= DEMO MAIL =================

exports.sendDemoMail = async (data) => {

  const html = buildTemplate("New Demo Request", data);

  await transporter.sendMail({
    from: `"FlowDesq Website" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL,
    replyTo: data.email,
    subject: "New Demo Request - FlowDesq",
    html
  });

};