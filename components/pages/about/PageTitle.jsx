import Image from "next/image";

export default function PageTitle() {
  return (
    <section className="relative pt-24 lg:pb-96">
      <picture className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
        <Image
          width={1920}
          height={789}
          src="/img/gradient_light.jpg"
          alt="gradient"
          className="h-full w-full"
        />
      </picture>
      <div className="container">
        <div className="mx-auto max-w-2xl py-16 text-center">
          <h1 className="mb-8 font-display text-4xl font-medium text-jacarta-700 dark:text-white">
            About FortuneNFT
          </h1>
          <p className="text-lg leading-normal dark:text-jacarta-300">
            FortuneNFT.world is a next‑generation decentralized NFT marketplace
            built for the Web3 era — a platform where users can buy, sell,
            trade, stake, and bid on NFTs with powerful utility and earning
            potential. Fortune NFT aims to empower creators, collectors, and
            investors by providing a secure, transparent, and scalable
            environment for digital and real‑world asset trading. It’s centered
            around blockchain‑verified ownership and seamless interaction across
            multiple networks. Fortune NFT bridges the gap between digital
            creativity and real‑world financial opportunities, creating a
            marketplace that’s not only about collectibles, but utility,
            ownership, and earnings in the blockchain ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
}
