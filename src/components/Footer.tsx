import Link from "next/link";
import React from "react";

function Footer() {
  const accountLinks = [
    {
      title: "Log in",
      href: "/women-store",
    },

    {
      title: "Sign up",
      href: "",
    },

    {
      title: "Redeem a Gift Card",
      href: "",
    },
  ];

  const companyLinks = [
    {
      title: "About",
      href: "/about",
    },

    {
      title: "Environmental Initiatives",
      href: "",
    },

    {
      title: "Factories",
      href: "",
    },

    {
      title: "DEI",
      href: "",
    },

    {
      title: "Careers",
      href: "",
    },

    {
      title: "International",
      href: "",
    },

    {
      title: "Accessibility",
      href: "",
    },
  ];

  const getHelpLinks = [
    {
      title: "Help Center",
      href: "",
    },

    {
      title: "Return Policy",
      href: "",
    },

    {
      title: "Shipping Info",
      href: "",
    },

    {
      title: "Bulk Orders",
      href: "",
    },
  ];

  const connectLinks = [
    {
      title: "Facebook",
      href: "",
    },

    {
      title: "Instagram",
      href: "",
    },

    {
      title: "Twitter",
      href: "",
    },

    {
      title: "Affiliates",
      href: "",
    },

    {
      title: "Our Stores",
      href: "",
    },
  ];

  return (
    <footer className="bg-gray-100 px-4 lg:px-20 py-12">
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="flex flex-col col-span-1 gap-2">
          <h3 className="mb-2">Acoount</h3>
          {accountLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block text-gray-500 text-sm font-thin hover:text-[#2368cd] hover:underline"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col col-span-1 gap-2">
          <h3 className="mb-2">Company</h3>
          {companyLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block text-gray-500 text-sm font-thin hover:text-[#2368cd] hover:underline"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col col-span-1 gap-2">
          <h3 className="mb-2">Get Help</h3>
          {getHelpLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block text-gray-500 text-sm font-thin hover:text-[#2368cd] hover:underline"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col col-span-1 gap-2">
          <h3 className="mb-2">Connect</h3>
          {connectLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block text-gray-500 text-sm font-thin hover:text-[#2368cd] hover:underline"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col col-span-2 gap-2">
          <h3 className="text-2xl mb-2">
            Sign up to receive 10% off your first order.
          </h3>
          <div className="flex justify-center items-center">
            <input
              type="text"
              placeholder="Email Adress"
              className="w-full px-3 py-4 bg-white border border-gray-300"
            />

            <div className="p-4 bg-black">
              <i>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#fff"
                    d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z"
                  />
                </svg>
              </i>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-black">
        <div className="flex justify-center items-center text-center">
          <span>This template is made with</span>
          <span>
            <span className="text-center">
              <i>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#d90f0f"
                    fillOpacity="0"
                    d="M12 8c0 0 0 0 0.76 -1c0.88 -1.16 2.18 -2 3.74 -2c2.49 0 4.5 2.01 4.5 4.5c0 0.93 -0.28 1.79 -0.76 2.5c-0.81 1.21 -8.24 9 -8.24 9c0 0 -7.43 -7.79 -8.24 -9c-0.48 -0.71 -0.76 -1.57 -0.76 -2.5c0 -2.49 2.01 -4.5 4.5 -4.5c1.56 0 2.87 0.84 3.74 2c0.76 1 0.76 1 0.76 1Z"
                  >
                    <animate
                      fill="freeze"
                      attributeName="fill-opacity"
                      begin="0.7s"
                      dur="0.5s"
                      values="0;1"
                    />
                  </path>
                  <path
                    fill="none"
                    stroke="#d90f0f"
                    strokeDasharray="32"
                    strokeDashoffset="32"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c0 0 0 0 -0.76 -1c-0.88 -1.16 -2.18 -2 -3.74 -2c-2.49 0 -4.5 2.01 -4.5 4.5c0 0.93 0.28 1.79 0.76 2.5c0.81 1.21 8.24 9 8.24 9M12 8c0 0 0 0 0.76 -1c0.88 -1.16 2.18 -2 3.74 -2c2.49 0 4.5 2.01 4.5 4.5c0 0.93 -0.28 1.79 -0.76 2.5c-0.81 1.21 -8.24 9 -8.24 9"
                  >
                    <animate
                      fill="freeze"
                      attributeName="stroke-dashoffset"
                      dur="0.7s"
                      values="32;0"
                    />
                  </path>
                </svg>
              </i>
            </span>
          </span>
          <span>by</span>
          <a
            href=""
            className="text-blue-500 underline hover:no-underline ml-0.5"
          >
            Amin Nabizadeh
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
