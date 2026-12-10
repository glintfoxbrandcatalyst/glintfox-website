"use client"

import React from "react"
import dynamic from "next/dynamic"

export const LazyLiveWebFrame = dynamic(() => import("./LiveWebFrame"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[272px] w-full rounded-2xl border border-white/10 bg-[#080a0f]"
    />
  ),
})

export const LazyLiveMobileFrame = dynamic(() => import("./LiveMobileFrame"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="mx-auto h-[344px] w-full max-w-[244px] rounded-[2rem] border border-white/15 bg-[#080a0f]"
    />
  ),
})
