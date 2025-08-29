import React from "react";

const footerData = {
  socialIcons: [
    "fb.png",
    "Instagram.png",
    "yt.png",
    "twitter.png",
    "tiktok1.png",
    "linkdin.png",
  ],
  sections: [
    {
      title: "Menu",
      menus: [
        { items: ["Hone", "Eat", "Drink", "Events", "Club"] },
        { items: ["Blog", "Careers", "Contact", "FAQs"] },
      ],
    },
    {
      title: "Utility Pages",
      menus: [
        {
          items: [
            "Start Here",
            "Pay with Crypto",
            "Style Guide",
            "Password Protected",
            "404 Not Found",
            "Licenses",
            "Changelog",
          ],
        },
      ],
    },
  ],

  partnerSection: {
    image: "",
    title: "",
    des: "",
  },
  logo: "logo.png",
  copyright: `© ${new Date().getFullYear()} All right reserved.`,
};

const MenuSection = (title, menus) => {
  return (
    <div>
      <p>{title}</p>
      <div>
        {menus.map((menu, index) => (
          <ul key={index}>
            {menu.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
function Footer() {
  
  const { socialIcons, sections, partnerSection, logo, copyright } = footerData;
  return (
    <footer>
      <div>
        {/* left */}
        <div>
          <img src={logo} alt="" />
          <p>{copyright}</p>
          <div>
            {socialIcons.map((icon, index) => (
              <a href="" key={index}>
                <img src={icon} alt="" />
              </a>
            ))}
          </div>
        </div>
        {/* right */}
        <div></div>
      </div>
    </footer>
  );
}

export default Footer;
