import React from "react";
import { Autocomplete, AutocompleteItem, Button } from "@nextui-org/react";

function HeroArea() {
  return (
    <section className="bg-[url('./hero.png')] w-full h-[80vh] bg-no-repeat bg-cover mt-4 overflow-hidden">
      <div className="container w-[80%] mx-auto">
        <h1 className="text-2xl lg:text-5xl w-full lg:w-[55%] py-10 px-10 mt-[30px] text-white leading-tight text-center lg:text-start">
          Find amazing things to do anytime, anywhere in Lagos.
        </h1>

        <div className="bg-[#FBFCFF] w-full lg:w-[750px] h-auto lg:h-[150px py-12 px-12 lg:ms-10 rounded-xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
            <div>
              <Autocomplete
                labelPlacement="outside"
                label="Location"
                placeholder="Oshodi"
                className="w-[100%]"
              >
                <AutocompleteItem value="Hablu mama">Oshodi</AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mama
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mami
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu pagol
                </AutocompleteItem>
              </Autocomplete>
            </div>

            <div>
              <Autocomplete
                labelPlacement="outside"
                label="Date"
                placeholder="Date"
                className="w-[100%]"
              >
                <AutocompleteItem value="Hablu mama">Date</AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mama
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mami
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu pagol
                </AutocompleteItem>
              </Autocomplete>
            </div>

            <div>
              <Autocomplete
                labelPlacement="outside"
                label="Activities"
                placeholder="Night Clubs"
                className="w-[100%]"
              >
                <AutocompleteItem value="Hablu mama">
                  Night Clubs
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mama
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu mami
                </AutocompleteItem>
                <AutocompleteItem value="Hablu mama">
                  Hablu pagol
                </AutocompleteItem>
              </Autocomplete>
            </div>
            <div>
              <Button color="primary" className="w-full p-7 mt-3">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroArea;
