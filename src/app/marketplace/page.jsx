"use client";
import { Fragment, useState, useEffect, useMemo } from "react";
import { Dialog, Disclosure, Menu, Transition } from "@headlessui/react";
import {
  XMarkIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  FunnelIcon,
  MinusIcon,
  PlusIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import { classNames } from "@/utils/classNames";
import { GetAllProduct } from "@/services/productService";
import LoadingComponent from "../loading";
import CommonUtil from "@/common/commonUtils";
import { useParams } from "next/navigation";

const colorwayToPrimaryColor = {
  "White/Black/Green Glow": "White",
  "White/Racer Blue": "White",
  "Dark Stucco/Flat Pewter/Phantom/Light Bone": "Brown",
  "White/Black": "White",
  "Black": "Black",
  "Black/Gunmetal": "Black",
  "Black/White": "Black",
  "Dark Smoke Grey/Light Smoke Grey/Barely Green/Dark Smoke Grey": "Grey",
  "Light Orewood Brown/Sail": "Brown",
  "Yellow": "Yellow",
  "Pale Ivory": "Beige",
  "Sail/Cream/Coconut": "Beige",
  "Cyber Teal/White/Armoury Navy/Cyber Teal": "Blue",
  "Volt/Barely Volt/Black": "Yellow",
  "Black/Black": "Black",
  "Global Red/Pink Glow/Teal Nebula": "Red",
  "Black/Black/Enigma Stone": "Black",
  "Flax/Flax": "Beige",
  "Bright Blue/University Red/White": "Blue",
  "White/Varsity Red/White/Black": "White",
  "White/Neutral Grey/Industrial Blue": "White",
  "White/White/Flat Pewter/Black": "White",
  "Armoury Navy/Bright Cactus": "Navy",
  "White/Black/Gym Red": "White",
  "Blue Grey": "Blue",
  "Blue Void/Leche Blue/Tropical Twist/Bleached Coral": "Blue",
  "Archaeo Brown/Archaeo Brown/Archaeo Brown": "Brown",
  "Black/Anthracite/Summit White": "Black",
  "White/Sail/Black/Gym Red": "White",
  "Sail/Black": "Beige",
  "Dynamic Yellow/Lemon Chiffon/Green Spark": "Green",
  "Sail/Gum Yellow/Midnight Navy": "Beige",
  "Oxidised Green": "Green",
  "Midnight Green": "Green",
  "Obsidian/Black/White": "Navy",
  "Phantom/Coconut Milk/Amber Brown/Star Blue": "Brown",
  "Iron Grey/Black/White": "Grey",
  "Sail/Sail/Anthracite": "Beige",
  "Dusty Cactus/Anthracite": "Teal",
  "Multi-Colour": "Multi-Colour",
  "Light Silver/Light Silver/Vapour Green": "Silver",
  "Black/Phantom": "Black",
  "Black/Black/White": "Black",
  "Jade Horizon/Jade Horizon/Oil Green": "Green",
};

const getPrimaryColor = (colorway) => {
  return colorwayToPrimaryColor[colorway] || "Multi-Colour";
};

const Entry = {
  SubCategories: [
    { name: "Lifestyle" },
    { name: "Tops and T-Shirts" },
    { name: "Shorts" },
    { name: "Bags and Backpacks" },
    { name: "Hats and Headwear" },
    { name: "Jordan" },
  ],
  Filters: [
    {
      id: "color",
      name: "Color",
      options: [
        { value: "White", label: "White", checked: false },
        { value: "Black", label: "Black", checked: false },
        { value: "Blue", label: "Blue", checked: false },
        { value: "Green", label: "Green", checked: false },
        { value: "Yellow", label: "Yellow", checked: false },
        { value: "Brown", label: "Brown", checked: false },
        { value: "Red", label: "Red", checked: false },
        { value: "Grey", label: "Grey", checked: false },
        { value: "Beige", label: "Beige", checked: false },
        { value: "Silver", label: "Silver", checked: false },
        { value: "Multi-Colour", label: "Multi-Colour", checked: false },
        { value: "Navy", label: "Navy", checked: false },
        { value: "Teal", label: "Teal", checked: false },
      ],
    },
    {
      id: "price",
      name: "Price Range",
      options: [
        { value: "0-1000", label: "₫0 - ₫1,000,000", checked: false },
        { value: "1000-2000", label: "₫1,000,000 - ₫2,000,000", checked: false },
        { value: "2000-3000", label: "₫2,000,000 - ₫3,000,000", checked: false },
        { value: "3000+", label: "₫3,000,000+", checked: false },
      ],
    },
  ],
  SortOptions: [
    { name: "Price: Low to High", value: "price-asc" },
    { name: "Price: High to Low", value: "price-desc" },
  ],
  FooterNavigation: {
    account: [
      { name: "Manage Account", href: "#" },
      { name: "Orders", href: "#" },
    ],
    service: [
      { name: "Help Center", href: "#" },
      { name: "Returns", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
    ],
    connect: [
      { name: "Twitter", href: "#" },
      { name: "Facebook", href: "#" },
    ],
  },
};

export default function MarketplacePage() {
  const { subCategories, sortCriteria } = useParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedSubCategories, setSelectedSubCategories] = useState(
    subCategories ? subCategories.split(",") : []
  );
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [sortOption, setSortOption] = useState(sortCriteria || "price-asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);

  const { productData, isLoading, isError } = GetAllProduct();

  const handleSubCategoryChange = (category) => {
    setSelectedSubCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleColorChange = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color)
        ? prev.filter((c) => c !== color)
        : [...prev, color]
    );
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (range) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(range)
  ? prev.filter((r) => r !== range)
        : [...prev, range]
    );
    setCurrentPage(1);
  };

  const handleSortChange = (sortOption) => {
    setSortOption(sortOption);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const filteredAndSortedProducts = useMemo(() => {
    return productData
      ? productData
          .filter((product) => {
            const subCategoryMatch =
              selectedSubCategories.length === 0 ||
              selectedSubCategories.includes(product.subCategory);
            const colorMatch =
              selectedColors.length === 0 ||
              product.specs.some((spec) =>
                selectedColors.includes(getPrimaryColor(spec.title))
              );
            const priceMatch =
              selectedPriceRanges.length === 0 ||
              selectedPriceRanges.some((range) => {
                const [min, max] = range.split("-").map(Number);
                const price = Number(product.price);
                return max ? price >= min && price <= max : price >= min;
              });
            const searchMatch =
              searchQuery === "" ||
              product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.description.toLowerCase().includes(searchQuery.toLowerCase());
            return subCategoryMatch && colorMatch && priceMatch && searchMatch;
          })
          .sort((a, b) => {
            if (sortOption === "price-asc") {
              return a.price - b.price;
            } else if (sortOption === "price-desc") {
              return b.price - b.price;
            }
            return 0;
          })
      : [];
  }, [productData, selectedSubCategories, selectedColors, selectedPriceRanges, searchQuery, sortOption]);

  const totalItems = filteredAndSortedProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredAndSortedProducts.slice(startIndex, endIndex);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Optional: Function for color swatch hex codes
  const getColorHex = (color) => {
    const colorMap = {
      White: "#FFFFFF",
      Black: "#000000",
      Blue: "#0000FF",
      Green: "#008000",
      Yellow: "#FFFF00",
      Brown: "#8B4513",
      Red: "#FF0000",
      Grey: "#808080",
      Beige: "#F5F5DC",
      Silver: "#C0C0C0",
      "Multi-Colour": "linear-gradient(to right, #FF0000, #00FF00, #0000FF)",
      Navy: "#000080",
      Teal: "#008080",
    };
    return colorMap[color] || "#000000";
  };

  return (
    <div className="bg-white">
      {isLoading ? (
        <LoadingComponent />
      ) : (
        <div>
          {/* Mobile Filters Dialog */}
          <Transition.Root show={mobileFiltersOpen} as={Fragment}>
            <Dialog
              as="div"
              className="relative z-40 lg:hidden"
              onClose={setMobileFiltersOpen}
            >
              <Transition.Child
                as={Fragment}
                enter="transition-opacity ease-linear duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition-opacity ease-linear duration-300"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="fixed inset-0 bg-black bg-opacity-25" />
              </Transition.Child>

              <div className="fixed inset-0 z-40 flex">
                <Transition.Child
                  as={Fragment}
                  enter="transition ease-in-out duration-300 transform"
                  enterFrom="translate-x-full"
                  enterTo="translate-x-0"
                  leave="transition ease-in-out duration-300 transform"
                  leaveFrom="translate-x-0"
                  leaveTo="translate-x-full"
                >
                  <Dialog.Panel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
                    <div className="flex items-center justify-between px-4">
                      <h2 className="text-lg font-medium text-gray-900">
                        Filters
                      </h2>
                      <button
                        type="button"
                        className="relative -mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                        onClick={() => setMobileFiltersOpen(false)}
                      >
                        <span className="absolute -inset-0.5" />
                        <span className="sr-only">Close menu</span>
                        <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                      </button>
                    </div>

                    <form className="mt-4 border-t border-gray-200">
                      <h3 className="sr-only">Categories</h3>
                      <ul
                        role="list"
                        className="px-2 py-3 font-medium text-gray-900"
                      >
                        {Entry.SubCategories.map((category) => (
                          <li key={category.name}>
                            <div className="block px-2 py-3">
                              <input
                                type="checkbox"
                                id={`filter-mobile-${category.name}`}
                                name="subCategories"
                                value={category.name}
                                checked={selectedSubCategories.includes(
                                  category.name
                                )}
                                onChange={() =>
                                  handleSubCategoryChange(category.name)
                                }
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                              />
                              <label
                                htmlFor={`filter-mobile-${category.name}`}
                                className="ml-3 text-gray-500"
                              >
                                {category.name}
                              </label>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {Entry.Filters.map((section) => (
                        <Disclosure
                          as="div"
                          key={section.id}
                          className="border-t border-gray-200 px-4 py-6"
                        >
                          {({ open }) => (
                            <>
                              <h3 className="-mx-2 -my-3 flow-root">
                                <Disclosure.Button className="flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500">
                                  <span className="font-medium text-gray-900">
                                    {section.name}
                                  </span>
                                  <span className="ml-6 flex items-center">
                                    {open ? (
                                      <MinusIcon
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <PlusIcon
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </span>
                                </Disclosure.Button>
                              </h3>
                              <Disclosure.Panel className="pt-6">
                                <div className="space-y-6">
                                  {section.options.map((option, optionIdx) => (
                                    <div
                                      key={option.value}
                                      className="flex items-center"
                                    >
                                      <input
                                        id={`filter-mobile-${section.id}-${optionIdx}`}
                                        name={`${section.id}[]`}
                                        type="checkbox"
                                        checked={
                                          section.id === "color"
                                            ? selectedColors.includes(
                                                option.value
                                              )
                                            : selectedPriceRanges.includes(
                                                option.value
                                              )
                                        }
                                        onChange={() =>
                                          section.id === "color"
                                            ? handleColorChange(option.value)
                                            : handlePriceRangeChange(
                                                option.value
                                              )
                                        }
                                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                      />
                                      <label
                                        htmlFor={`filter-mobile-${section.id}-${optionIdx}`}
                                        className="ml-3 min-w-0 flex-1 text-gray-500"
                                      >
                                        {option.label}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </Disclosure.Panel>
                            </>
                          )}
                        </Disclosure>
                      ))}
                    </form>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </Dialog>
          </Transition.Root>

          <main className="mx-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between border-b border-gray-200 pb-6 pt-20">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                New Arrivals
              </h1>

              <div className="my-4 h-[50px] gap-x-4 self-stretch lg:gap-x-6">
                <form className="flex w-[250px] flex-1 rounded-full bg-[#F5F5F5]">
                  <label
                    htmlFor="search-field"
                    className="sr-only text-[#6D6D6D]"
                  >
                    Search
                  </label>
                  <div className="relative w-full">
                    <MagnifyingGlassIcon
                      className="pointer-events-none absolute inset-y-0 left-1.5 h-full w-5 text-gray-900"
                      aria-hidden="true"
                    />
                    <input
                      id="search-field"
                      className="block h-full w-full border-0 bg-transparent py-2 pl-8 pr-0 focus:outline-none sm:text-sm dark:text-white"
                      placeholder="Search..."
                      type="search"
                      name="search"
                      value={searchQuery}
                      onChange={handleSearchChange}
                    />
                  </div>
                </form>
              </div>

              <div className="flex items-center">
                <Menu as="div" className="relative inline-block text-left">
                  <div>
                    <Menu.Button className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                      Sort
                      <ChevronDownIcon
                        className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                        aria-hidden="true"
                      />
                    </Menu.Button>
                  </div>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        {Entry.SortOptions.map((option) => (
                          <Menu.Item key={option.name}>
                            {({ active }) => (
                              <a
                                href="#"
                                className={classNames(
                                  sortOption === option.value
                                    ? "font-medium text-gray-900"
                                    : "text-gray-500",
                                  active ? "bg-gray-100" : "",
                                  "block px-4 py-2 text-sm"
                                )}
                                onClick={() => handleSortChange(option.value)}
                              >
                                {option.name}
                              </a>
                            )}
                          </Menu.Item>
                        ))}
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>

                <button
                  type="button"
                  className="-m-2 ml-5 p-2 text-gray-400 hover:text-gray-500 sm:ml-7"
                >
                  <span className="sr-only">View grid</span>
                  <Squares2X2Icon className="h-5 w-1" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="-m-2 ml-4 p-2 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <span className="sr-only">Filters</span>
                  <FunnelIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <section aria-labelledby="products-heading" className="pb-24 pt-6">
              <h2 id="products-heading" className="sr-only">
                Products
              </h2>

              <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-5">
                <form className="col-span-1 hidden lg:col-span-1 lg:block">
                  <h3 className="sr-only">Categories</h3>
                  <ul
                    role="list"
                    className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-gray-900"
                  >
                    {Entry.SubCategories.map((category) => (
                      <li key={category.name}>
                        <div className="block px-2 py-1">
                          <input
                            type="checkbox"
                            id={`filter-desktop-${category.name}`}
                            name="subCategories"
                            value={category.name}
                            checked={selectedSubCategories.includes(
                              category.name
                            )}
                            onChange={() =>
                              handleSubCategoryChange(category.name)
                            }
                            className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                          />
                          <label
                            htmlFor={`filter-desktop-${category.name}`}
                            className="ml-3 text-gray-500"
                          >
                            {category.name}
                          </label>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {Entry.Filters.map((section) => (
                    <Disclosure
                      as="div"
                      key={section.id}
                      className="border-b border-gray-200 py-6"
                    >
                      {({ open }) => (
                        <>
                          <h3 className="-my-3 flow-root">
                            <Disclosure.Button className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                              <span className="font-medium text-gray-900">
                                {section.name}
                              </span>
                              <span className="ml-6 flex items-center">
                                {open ? (
                                  <MinusIcon
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <PlusIcon
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </Disclosure.Button>
                          </h3>
                          <Disclosure.Panel className="pt-6">
                            <div className="space-y-4">
                              {section.options.map((option, optionIdx) => (
                                <div
                                  key={option.value}
                                  className="flex items-center"
                                >
                                  <input
                                    id={`filter-${section.id}-${optionIdx}`}
                                    name={`${section.id}[]`}
                                    type="checkbox"
                                    checked={
                                      section.id === "color"
                                        ? selectedColors.includes(option.value)
                                        : selectedPriceRanges.includes(
                                            option.value
                                          )
                                    }
                                    onChange={() =>
                                      section.id === "color"
                                        ? handleColorChange(option.value)
                                        : handlePriceRangeChange(option.value)
                                    }
                                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                  />
                                  <label
                                    htmlFor={`filter-${section.id}-${optionIdx}`}
                                    className="ml-3 text-sm text-gray-600"
                                  >
                                    {option.label}
                                  </label>
                                  {/* Optional: Uncomment for color swatches
                                  {section.id === "color" && (
                                    <span
                                      className="inline-block h-4 w-4 mr-2 rounded-full"
                                      style={{ background: getColorHex(option.value) }}
                                    ></span>
                                  )}
                                  */}
                                </div>
                              ))}
                            </div>
                          </Disclosure.Panel>
                        </>
                      )}
                    </Disclosure>
                  ))}
                </form>

                {productData ? (
                  <div className="lg:col-span-4">
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
                      {paginatedProducts?.map((product) => (
                        <a
                          key={product._id}
                          href={`/marketplace/product-overviews/${product._id}`}
                          className="group my-4 text-sm"
                        >
                          <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                            <img
                              src={product.specs[0]?.imgList[0]}
                              alt={product.name}
                              className="aspect-square h-full w-full object-cover object-center"
                            />
                          </div>
                          <h3 className="mt-4 text-base font-medium text-gray-900">
                            {product.name}
                          </h3>
                          <p className="text-base font-light text-gray-500">
                            {product.type}
                          </p>
                          <p className="text-medium mt-2 text-base font-medium text-gray-900">
                            {CommonUtil.parsePrice(product.price)}
                          </p>
                        </a>
                      ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <div className="mt-10 flex justify-center space-x-2">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={classNames(
                            currentPage === 1
                              ? "cursor-not-allowed bg-gray-200"
                              : "bg-indigo-600 hover:bg-indigo-700",
                            "inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white"
                          )}
                        >
                          Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => (
                          <button
                            key={index + 1}
                            onClick={() => handlePageChange(index + 1)}
                            className={classNames(
                              currentPage === index + 1
                                ? "bg-indigo-600 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-50",
                              "inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md"
                            )}
                          >
                            {index + 1}
                          </button>
                        ))}

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className={classNames(
                            currentPage === totalPages
                              ? "cursor-not-allowed bg-gray-200"
                              : "bg-indigo-600 hover:bg-indigo-700",
                            "inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white"
                          )}
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <LoadingComponent />
                )}
              </div>
            </section>
          </main>

          <footer aria-labelledby="footer-heading" className="bg-white">
            <h2 id="footer-heading" className="sr-only">
              Footer
            </h2>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 gap-8 border-t border-gray-200 py-20 sm:grid-cols-2 sm:gap-y-0 lg:grid-cols-4">
                <div className="grid grid-cols-1 gap-y-10 lg:col-span-2 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Account
                    </h3>
                    <ul role="list" className="mt-6 space-y-6">
                      {Entry.FooterNavigation.account.map((item) => (
                        <li key={item.name} className="text-sm">
                          <a
                            href={item.href}
                            className="text-gray-500 hover:text-gray-600"
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Service
                    </h3>
                    <ul role="list" className="mt-6 space-y-6">
                      {Entry.FooterNavigation.service.map((item) => (
                        <li key={item.name} className="text-sm">
                          <a
                            href={item.href}
                            className="text-gray-500 hover:text-gray-600"
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-y-10 lg:col-span-2 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Company
                    </h3>
                    <ul role="list" className="mt-6 space-y-6">
                      {Entry.FooterNavigation.company.map((item) => (
                        <li key={item.name} className="text-sm">
                          <a
                            href={item.href}
                            className="text-gray-500 hover:text-gray-600"
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Connect
                    </h3>
                    <ul role="list" className="mt-6 space-y-6">
                      {Entry.FooterNavigation.connect.map((item) => (
                        <li key={item.name} className="text-sm">
                          <a
                            href={item.href}
                            className="text-gray-500 hover:text-gray-600"
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 py-10 sm:flex sm:items-center sm:justify-between">
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <p>Shipping to Canada ($CAD)</p>
                  <p className="ml-3 border-l border-gray-200 pl-3">English</p>
                </div>
                <p className="mt-6 text-center text-sm text-gray-500 sm:mt-0">
                  © 2021 Your Company, Inc.
                </p>
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}