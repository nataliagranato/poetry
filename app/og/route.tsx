import { ImageResponse } from 'next/og'

export function GET(request: Request) {
  let url = new URL(request.url)
  let title = url.searchParams.get('title') || 'Natália Granato'
  let fontSize = title.length > 42 ? 112 : title.length > 28 ? 128 : 144

  return new ImageResponse(
    (
      <div
        tw="relative flex h-full w-full flex-col justify-between bg-black px-14 py-16 text-white"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        <div tw="flex flex-1 items-center">
          <h1
            tw="m-0 max-w-[1080px] font-semibold leading-[0.96] tracking-tight"
            style={{ fontSize }}
          >
            {title}
          </h1>
        </div>

        <div tw="flex justify-center">
          <span tw="text-[52px] font-normal tracking-tight text-neutral-300">
            Natália Granato
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
