"use client";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const words = `At ZenX, we craft innovative tech solutions to help businesses thrive in the digital age. We specialize in building scalable, secure, and user-friendly applications that turn ideas into reality. With a focus on quality and creativity, ZenX is your trusted partner for driving growth through technology.
`;

export function AboutUs() {
  return<div className="max-w-3xl mx-auto my-20 px-4 text-center mb-100 pt-0 ">
    <TextGenerateEffect words={words} />
  </div> ;
}
