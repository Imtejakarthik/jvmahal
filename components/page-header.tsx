interface PageHeaderProps {
  title: string
  subtitle: string
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-maroon to-maroon/90 text-cream py-20 text-center">
      <div className="container mx-auto px-4">
        <h1 className="font-serif text-5xl md:text-6xl mb-4">{title}</h1>
        <p className="text-xl text-cream/90">{subtitle}</p>
      </div>
    </div>
  )
}
