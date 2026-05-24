const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "voxelpe.contact@gmail.com",
    pass: "iopg qzhe ksoc zaml"
  }
});

async function sendNewsletter(to, subject, message) {
  await transporter.sendMail({
    from: "NexaPlay 💜 <voxelpe.contact@gmail.com>",
    to,
    subject,
    text: message
  });
}

module.exports = { sendNewsletter };
