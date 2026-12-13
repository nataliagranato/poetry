import { ImageResponse } from 'next/og'

export function GET(request: Request) {
  let url = new URL(request.url)
  let title = url.searchParams.get('title') || 'Natália Granato'
  let fontSize = title.length > 42 ? 58 : title.length > 28 ? 68 : 82

  return new ImageResponse(
    (
      <div
        tw="relative flex h-full w-full flex-col justify-between bg-white p-16 text-black"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        <div tw="flex items-center justify-between">
          <span tw="text-xl font-medium tracking-widest text-neutral-500">
            POEMA
          </span>
          <div tw="flex items-center gap-3">
            <div tw="h-3 w-3 rounded-full bg-[#47a3f3]" />
            <span tw="text-xl font-medium tracking-tight">
              Natália Granato
            </span>
          </div>
        </div>

        <div tw="flex flex-col">
          <div tw="mb-8 h-px w-full bg-neutral-200" />
          <h1
            tw="m-0 max-w-[1050px] font-semibold leading-[1.05] tracking-tight"
            style={{ fontSize }}
          >
            {title}
          </h1>
        </div>

        <div tw="flex items-center justify-between text-neutral-500">
          <span tw="text-lg tracking-tight">
            A arte da palavra escrita, falada e cantada
          </span>
          <span tw="text-lg tracking-widest">poetry.nataliagranato.xyz</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
