import HambergurMenu from "@/components/nda-components/HambergurMenu"

const ServicePage = () => {
  return (
    <div className="service-theme relative">
      <header className="fixed inset-x-0 top-8 z-50">
        <nav className="mx-4 flex max-w-sm items-center justify-between rounded-lg bg-white p-4">
          <img src="/service-logo.svg" alt="nav-logo" className="h-6" />

          <div>
            <HambergurMenu />
          </div>
        </nav>
      </header>

      <div className="min-h-[80dvh] bg-[url('/service-hero-bg.png')] mask-b-from-90% bg-cover bg-center bg-no-repeat"></div>

      <div className="h-60 bg-green-500"></div>
    </div>
  )
}

export default ServicePage
