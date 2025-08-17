import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Heart,
  Star,
  Users,
  Calendar,
  MapPin,
  Clock,
  Shield,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Baby,
  School,
  User,
  MessageCircle,
  Menu,
  X,
  Bell
} from "lucide-react";
import { useState } from "react";

export default function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-purple-100/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
                <Baby className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">KidsQueue</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-purple-600 transition-colors">Features</a>
              <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors">About</a>
              <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</a>
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-purple-700 hover:text-purple-800 hover:bg-purple-50">
                Sign In
              </Button>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-purple-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-purple-100">
              <nav className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-purple-600 transition-colors">Features</a>
                <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors">About</a>
                <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</a>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="ghost" className="text-purple-700 hover:text-purple-800 hover:bg-purple-50">
                    Sign In
                  </Button>
                  <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white">
                    Get Started
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-6">
        <div className="container mx-auto text-center">
          <div className="animate-fade-in">
            <Badge className="mb-6 bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200">
              ✨ The smarter way to manage childcare
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              The Smarter Way to Manage
              <br />
              <span className="gradient-text">Childcare Search</span>
              <br />
              and Waitlists
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Streamline your childcare search with intelligent waitlist management, 
              real-time notifications, and comprehensive provider insights all in one beautiful platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-xl px-8 py-4 text-lg">
                Start Managing
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50 px-8 py-4 text-lg">
                Learn How It Works
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-20 animate-fade-in">
            <div className="relative mx-auto max-w-5xl">
              <div className="glass-effect rounded-3xl p-8 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576089072626-32eb21101ac4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Happy children playing and learning" 
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute -bottom-4 left-8 right-8 flex justify-center space-x-4">
                  <div className="glass-effect rounded-2xl px-6 py-3 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Available Spots</span>
                    </div>
                  </div>
                  <div className="glass-effect rounded-2xl px-6 py-3 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Bell className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium">Smart Alerts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About KidsQueue Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in">
              <h2 className="text-4xl font-bold mb-6">About KidsQueue</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                KidsQueue was built to simplify childcare management for busy parents and 
                administrators. Our platform combines powerful queue management with 
                intuitive design to make childcare coordination effortless.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                  <span className="text-gray-700">Intelligent waitlist prioritization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                  <span className="text-gray-700">Real-time availability updates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                  <span className="text-gray-700">Seamless communication tools</span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white">
                Learn More
              </Button>
            </div>
            <div className="animate-fade-in">
              <div className="relative">
                <div className="glass-effect rounded-3xl p-8 shadow-xl">
                  <div className="w-full h-80 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-purple-700 font-semibold text-lg">Queue Analytics</p>
                      <p className="text-purple-600 text-sm mt-2">Smart insights for better decisions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gradient-to-br from-purple-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Powerful Features for Modern Childcare</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to streamline childcare management and give your children the best.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-effect border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-purple-800">Smart Waitlist Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Intelligent queue prioritization with automated notifications and real-time position updates.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <School className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-purple-800">Parent-Friendly Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Streamlined application process with document management and progress tracking.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-purple-800">Expertise & Personal Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Detailed insights and analytics to help you make informed childcare decisions.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Feature Image */}
          <div className="mt-20">
            <div className="glass-effect rounded-3xl p-8 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Children learning and playing together" 
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 to-purple-800">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Managing Your Waitlists in Minutes
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of families who have streamlined their childcare search with KidsQueue.
          </p>
          <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100 shadow-xl px-8 py-4 text-lg">
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Loved by Daycares & Parents</h2>
            <p className="text-xl text-gray-600">See what our community has to say about KidsQueue</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-effect border-purple-100">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "KidsQueue made finding childcare so much easier. The waitlist management is brilliant!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Johnson</div>
                    <div className="text-sm text-gray-500">Parent of 2</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-100">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "Finally, a platform that understands what childcare providers need. Game changer!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <School className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Little Learners Daycare</div>
                    <div className="text-sm text-gray-500">Childcare Provider</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-100">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "The smart notifications kept us informed every step of the way. Highly recommend!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Maria Rodriguez</div>
                    <div className="text-sm text-gray-500">Working Parent</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
                  <Baby className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">KidsQueue</span>
              </div>
              <p className="text-gray-400 mb-6">
                Making childcare management smarter, simpler, and more efficient for everyone.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6">Product</h3>
              <div className="space-y-3">
                <a href="#features" className="block text-gray-400 hover:text-white transition-colors">Features</a>
                <a href="#pricing" className="block text-gray-400 hover:text-white transition-colors">Pricing</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Integrations</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">API</a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6">Support</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Help Center</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Contact Us</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Status</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Community</a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6">Company</h3>
              <div className="space-y-3">
                <a href="#about" className="block text-gray-400 hover:text-white transition-colors">About Us</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Careers</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Privacy</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Terms</a>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-gray-800" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 KidsQueue. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Made with ❤️ for families everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
