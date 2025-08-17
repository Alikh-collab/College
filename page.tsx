"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Code, ChevronRight, Users, Award, BookOpen } from "lucide-react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="heading-font text-xl text-foreground">IT Колледж КЗ</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("specialties")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Специальности
              </button>
              <button
                onClick={() => scrollToSection("grants")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Гранты
              </button>
              <button
                onClick={() => scrollToSection("registration")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Регистрация
              </button>
              <Button onClick={() => scrollToSection("application")} size="sm">
                Подать заявку
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <Badge variant="secondary" className="mb-6 animate-pulse-glow">
              Набор 2025 открыт!
            </Badge>
            <h1 className="heading-font text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
              Поступи в{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                IT-колледж
              </span>{" "}
              Казахстана!
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Получи современное IT-образование с практическим опытом. 153 000 грантов доступно в 2025 году, с
              приоритетом на технические специальности.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => scrollToSection("specialties")} className="animate-pulse-glow">
                Выбрать специальность
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("grants")}>
                Узнать о грантах
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className={`text-center transition-all duration-700 delay-200 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}
            >
              <div className="flex items-center justify-center mb-4">
                <Award className="h-12 w-12 text-primary" />
              </div>
              <h3 className="heading-font text-3xl text-foreground mb-2">153,000</h3>
              <p className="text-muted-foreground">Грантов на 2025 год</p>
            </div>
            <div
              className={`text-center transition-all duration-700 delay-400 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}
            >
              <div className="flex items-center justify-center mb-4">
                <Users className="h-12 w-12 text-secondary" />
              </div>
              <h3 className="heading-font text-3xl text-foreground mb-2">95%</h3>
              <p className="text-muted-foreground">Трудоустройство выпускников</p>
            </div>
            <div
              className={`text-center transition-all duration-700 delay-600 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}
            >
              <div className="flex items-center justify-center mb-4">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
              <h3 className="heading-font text-3xl text-foreground mb-2">5+</h3>
              <p className="text-muted-foreground">IT специальностей</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-font text-3xl md:text-4xl text-foreground mb-8">Почему выбирают наш колледж?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Code className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="heading-font">Современные технологии</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Изучай актуальные языки программирования, фреймворки и инструменты, которые используются в ведущих
                    IT-компаниях.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Users className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="heading-font">Практический опыт</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Работай над реальными проектами, стажировки в IT-компаниях и менторство от опытных разработчиков.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Award className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="heading-font">Гарантированное трудоустройство</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Партнерство с ведущими IT-компаниями Казахстана обеспечивает высокий процент трудоустройства
                    выпускников.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <GraduationCap className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="heading-font">Доступное образование</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Большое количество грантов и доступная стоимость платного обучения делают IT-образование доступным
                    для всех.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="heading-font text-lg">IT Колледж КЗ</span>
              </div>
              <p className="text-muted-foreground">Ведущий IT колледж Казахстана, готовящий специалистов будущего.</p>
            </div>
            <div>
              <h4 className="heading-font text-lg mb-4">Контакты</h4>
              <p className="text-muted-foreground mb-2">г. Алматы, ул. Абая 150</p>
              <p className="text-muted-foreground mb-2">+7 (727) 123-45-67</p>
              <p className="text-muted-foreground">info@itcollege.kz</p>
            </div>
            <div>
              <h4 className="heading-font text-lg mb-4">Быстрые ссылки</h4>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("specialties")}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Специальности
                </button>
                <button
                  onClick={() => scrollToSection("grants")}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Гранты и оплата
                </button>
                <button
                  onClick={() => scrollToSection("registration")}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Регистрация
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground">© 2025 IT Колледж Казахстана. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
