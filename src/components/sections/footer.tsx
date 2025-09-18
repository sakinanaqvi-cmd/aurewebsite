export function Footer() {
  return <footer className="border-t border-foreground px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6">
            <span className="text-2xl font-editorial text-foreground">aure</span>
            <div className="hidden md:block w-px h-6 bg-foreground"></div>
            <span className="font-body text-sm text-muted-foreground">your icons, your look. made effortless.</span>
          </div>
          
          <div className="flex items-center space-x-8 font-body text-sm text-muted-foreground">
            <span>© 2025 aure</span>
            <span>coming soon</span>
          </div>
        </div>
      </div>
    </footer>;
}