import { Button, Heading } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="h-[80vh] w-full relative bg-ui-bg-subtle overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="content-container absolute inset-0 z-10 flex flex-col justify-center items-start text-left gap-8">
        <div className="max-w-[600px] flex flex-col gap-y-4">
          <Heading
            level="h1"
            className="text-5xl leading-[1.1] text-ui-fg-base font-bold tracking-tight"
          >
            Elevate Your Style with Premium Essentials
          </Heading>
          <Text className="text-xl leading-relaxed text-ui-fg-subtle">
            Expertly crafted, sustainably sourced, and designed for those who appreciate the finer details. Discover our latest collection today.
          </Text>
        </div>
        
        <div className="flex gap-4">
          <LocalizedClientLink href="/store">
            <Button size="large" variant="primary" className="rounded-full px-8 py-3 h-auto text-base">
              Shop the Collection
            </Button>
          </LocalizedClientLink>
          <LocalizedClientLink href="/collections">
            <Button size="large" variant="secondary" className="rounded-full px-8 py-3 h-auto text-base">
              View Collections
            </Button>
          </LocalizedClientLink>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 z-10 hidden small:block">
        <div className="flex items-center gap-x-4">
          <div className="w-12 h-px bg-ui-border-strong"></div>
          <span className="text-ui-fg-muted uppercase tracking-widest text-xsmall-regular">
            Est. 2026
          </span>
        </div>
      </div>
    </div>
  )
}

import { Text } from "@medusajs/ui"

export default Hero
