import petBed from "@/assets/images/products/pet-bed.webp";
import raisedFeeder from "@/assets/images/products/raised-feeder.webp";
import pine from "@/assets/images/textures/pine.webp";
import teak from "@/assets/images/textures/teak.webp";
import logo from "@/assets/logos/logo-white.png";

const photoStyles = "absolute inset-0 size-full object-cover";

export function BrandCollage() {
  return (
    <div className="flex flex-col gap-1.5 lg:sticky lg:top-0 lg:h-dvh lg:w-7/12">
      <div className="flex gap-1.5 lg:min-h-0 lg:flex-620">
        <div className="relative hidden flex-600 lg:block">
          <img
            alt=""
            className={photoStyles}
            height={1240}
            src={raisedFeeder}
            width={1200}
          />
        </div>

        <div className="flex grow flex-col gap-1.5 lg:flex-234">
          <div className="relative hidden flex-300 lg:block">
            <img
              alt=""
              className={photoStyles}
              height={600}
              src={teak}
              width={468}
            />
          </div>

          <div className="bg-copper flex items-center justify-center overflow-hidden lg:min-h-0 lg:flex-314">
            <img
              alt="Mádela, para seu pet, com amor"
              className="size-36 object-contain lg:size-full lg:max-h-62.5"
              height={500}
              src={logo}
              width={500}
            />
          </div>
        </div>
      </div>

      <div className="hidden min-h-0 flex-274 gap-1.5 lg:flex">
        <div className="relative flex-234">
          <img
            alt=""
            className={photoStyles}
            height={548}
            src={pine}
            width={468}
          />
        </div>

        <div className="relative flex-600">
          <img
            alt=""
            className={photoStyles}
            height={548}
            src={petBed}
            width={1200}
          />
        </div>
      </div>
    </div>
  );
}
