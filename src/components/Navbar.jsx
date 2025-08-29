import React from "react";

import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarMenuItem,
  Link,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { ChevronDownIcon, UserIcon } from "@heroicons/react/24/outline";

function MyNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuItems = [
    "Eat & Drink",
    "Club",
    "Things to do",
    "Account",
    "Contact Now",
  ];
  return (
    <section className="mt-4">
      <Navbar
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        maxWidth="2xl"
      >
        <NavbarContent className="sm:hidden" justify="start">
          <NavbarMenuToggle
            aria-level={isMenuOpen ? "Close Menu" : "open Menu"}
          />
        </NavbarContent>
        <NavbarContent className="sm:hidden pr-3">
          <NavbarBrand>
            <img src="/Logo.png" className="w-44" alt="logo" />
          </NavbarBrand>
        </NavbarContent>

        {/* Desktop Device */}
        <NavbarContent className="hidden sm:flex w-full gap-4 justify-between items-center">
          <NavbarBrand>
            <img src="/Logo.png" className="w-44" alt="Logo" />
          </NavbarBrand>

          <NavbarItem>
            <Link className="text-black">Eat & Drink</Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="text-black">
              Club{" "}
              <sup className="text-white bg-blue-600 px-3 py-3 rounded-lg  font-semibold text-center">
                +HOT
              </sup>
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Dropdown>
              <DropdownTrigger>
                <Button variant="none">
                  Things To Do{" "}
                  <ChevronDownIcon className="w-4 h-4 text-blue-400 font-semibold" />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Static Actions">
                <DropdownItem key="water sports">Water Sports</DropdownItem>
                <DropdownItem key="parties">Parties</DropdownItem>
                <DropdownItem key="outdoors">Outdoors</DropdownItem>
                <DropdownItem key="rentals">Rentals</DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Delete file
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
          <NavbarItem>
            <Link className="foreground">
              <img src="Shop.png" alt="shop image" />
            </Link>
          </NavbarItem>

          <NavbarItem>
            <Dropdown>
              <DropdownTrigger>
                <Button variant="none">
                  <UserIcon className="w-6 h-5 text-gray-900 font-semibold" />
                  Account
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="profile">
                <DropdownItem key="my profile">My Profile</DropdownItem>

                <DropdownItem key="my history">My History</DropdownItem>
                <DropdownItem key="sign out">Sign Out</DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Delete file
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
          <NavbarItem>
            <Button color="primary">Contact Now</Button>
          </NavbarItem>
        </NavbarContent>

        <div className="lg:hidden">
          <NavbarContent className="w-full" justify="end">
            <NavbarItem className="hidden lg:flex"></NavbarItem>
            <NavbarItem>
              <Link className="foreground">
                <img src="Shop.png" alt="shop image" />
              </Link>
            </NavbarItem>
          </NavbarContent>

          <NavbarMenu className="bg-[#F5FAFF]">
            {menuItems.map((item, index) => (
              <NavbarMenuItem key={index}>
                <Link href="#" className="w-full text-black font-semibold ">
                  {item}
                </Link>
              </NavbarMenuItem>
            ))}
          </NavbarMenu>
        </div>
      </Navbar>
    </section>
  );
}

export default MyNavbar;
