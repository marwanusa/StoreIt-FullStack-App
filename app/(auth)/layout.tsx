import Image from "next/image";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
      <section className="hidden lg:flex w-2/5 justify-center bg-brand">
        <div className="flex-col max-w-[420px] text-white  justify-center space-y-[60px] items-start flex">
          <Image
            src={"/assets/icons/logo-full.svg"}
            alt="Logo"
            width={224}
            height={82}
          />
          <div className="space-y-8 ">
            <h1 className="h1 text-4xl">
              Manage your files <br /> the best way
            </h1>
            <p className="body-1">
              Awesome, we've created the perfect place for you to <br /> store
              all your documents.
            </p>
          </div>
          <div className="w-full flex justify-center items-center">
            <Image
              src={"/assets/images/files.png"}
              alt="Logo"
              width={342}
              height={342}
              className="transition-all duration-500 hover:scale-110 hover:rotate-3"
            />
          </div>
        </div>
      </section>
      <section className="flex flex-col justify-center items-center w-full lg:w-3/5 space-y-10">
        <Image
          src={"/assets/icons/logo-full-brand.svg"}
          alt="Logo"
          width={180}
          height={52}
          className="lg:hidden "
        />
        {children}
      </section>
    </div>
  );
};

export default layout;
