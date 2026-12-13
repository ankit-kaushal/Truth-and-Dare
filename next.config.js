/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["s3-us-west-2.amazonaws.com", "lh3.googleusercontent.com", "res.cloudinary.com"],
  },
};

module.exports = nextConfig;
