import { Card } from './ui/card';
import { Triangle } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-gray-100 pb-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-purple-600 font-medium mb-4 text-sm">What people are saying</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Trusted by startups and the<br />
            world's largest companies
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join the growing number of customers and champions who trust Clerk for
            authentication and user management.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 max-w-6xl mx-auto">
          {/* Left Column - Large Vercel Card */}
          <div className="lg:row-span-2 lg:mb-0">
            <Card className="p-8 h-full bg-white shadow-2xl border border-gray-200 rounded-xl">
              <div className="flex items-center mb-8">
                <Triangle className="w-5 h-5 text-black fill-black" />
                <span className="ml-2 text-lg font-semibold">Vercel</span>
              </div>
              <blockquote className="text-gray-900 text-lg leading-relaxed mb-12">
                "The best practices built-in to their &lt;SignIn/&gt; and &lt;UserProfile/&gt; components would take months to implement in-house, yet no sacrifice is made in terms of Enterprise extensibility or customization to your brand."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Guillermo Rauch"
                  width={48}
                  height={48}
                  className="rounded-full"
                  style={{ objectFit: 'cover' }}
                />
                <div className="ml-4">
                  <p className="font-semibold text-gray-900">Guillermo Rauch</p>
                  <p className="text-gray-600 text-sm">CEO / Vercel</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Top Right - Theo Browne */}
          <div>
            <Card className="p-6 bg-gray-100 shadow-sm border border-gray-200 rounded-xl h-full">
              <blockquote className="text-gray-900 mb-8 text-base leading-relaxed">
                "Clerk feels like the first time I booted my computer with an SSD. It's so much faster and simpler that it changed how I do things."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Theo Browne"
                  width={40}
                  height={40}
                  className="rounded-full"
                  style={{ objectFit: 'cover' }}
                />
                <div className="ml-3">
                  <p className="font-semibold text-gray-900 text-sm">Theo Browne</p>
                  <p className="text-gray-600 text-xs">CEO / Ping Labs</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Top Far Right - Julian Benegas */}
          <div>
            <Card className="p-6 bg-gray-100 shadow-sm border border-gray-200 rounded-xl h-full">
              <blockquote className="text-gray-900 mb-8 text-base leading-relaxed">
                "After spending many hours on auth issues that seemed simple (but were not), we moved to Clerk and all that burden was lifted. We kind of wish we'd made that decision earlier."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Julian Benegas"
                  width={40}
                  height={40}
                  className="rounded-full"
                  style={{ objectFit: 'cover' }}
                />
                <div className="ml-3">
                  <p className="font-semibold text-gray-900 text-sm">Julian Benegas</p>
                  <p className="text-gray-600 text-xs">CEO / BaseHub</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Middle Right - Kevin Van Gundy */}
          <div>
            <Card className="p-6 bg-gray-100 shadow-sm border border-gray-200 rounded-xl h-full">
              <blockquote className="text-gray-900 mb-0 text-base leading-relaxed">
                "Clerk let us spin up a new product in hours instead of weeks. As a company that deeply values developer velocity— Clerk is exactly what we needed."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Kevin Van Gundy"
                  width={40}
                  height={40}
                  className="rounded-full"
                  style={{ objectFit: 'cover' }}
                />
                <div className="ml-3">
                  <p className="font-semibold text-gray-900 text-sm">Kevin Van Gundy</p>
                  <p className="text-gray-600 text-xs">CEO / Hypermode</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Featured Stripe Card */}
          <div className='lg:row-span-2'>
            <Card className="p-8 h-full bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg border-0 rounded-xl h-full">
              <div className="mb-8">
                <span className="text-2xl font-bold">stripe</span>
              </div>
              <blockquote className="text-white text-lg leading-relaxed mb-12">
                "We're big admirers of what the @ClerkDev team are building and looking forward to working more closely with them."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Patrick Collison"
                  width={48}
                  height={48}
                  className="rounded-full"
                  style={{ objectFit: 'cover' }}
                />
                <div className="ml-4">
                  <p className="font-semibold text-white">Patrick Collison</p>
                  <p className="text-blue-100 text-sm">CEO / Stripe</p>
                </div>
              </div>
            </Card>
          </div>
          {/* Paul Copplestone - Supabase */}
          <Card className="p-6 bg-gray-100 shadow-sm border border-gray-200 rounded-xl">
            <blockquote className="text-gray-900 mb-8 text-base leading-relaxed">
              "Clerk's integration gives Supabase developers another incredible option for handling authentication. And the Clerk team are a pleasure to work with."
            </blockquote>
            <div className="flex items-center">
              <img
                src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                alt="Paul Copplestone"
                width={40}
                height={40}
                className="rounded-full"
                style={{ objectFit: 'cover' }}
              />
              <div className="ml-3">
                <p className="font-semibold text-gray-900 text-sm">Paul Copplestone</p>
                <p className="text-gray-600 text-xs">CEO / Supabase</p>
              </div>
            </div>
          </Card>

          {/* Dan Farrelly - Inngest */}
          <Card className="p-6 bg-gray-100 shadow-sm border border-gray-200 rounded-xl">
            <blockquote className="text-gray-900 mb-8 text-base leading-relaxed">
              "We were able to ship MFA, SSO, and SAML for our customers in a fraction of the time. Now, we have improved security and must-haves for enterprise prospects."
            </blockquote>
            <div className="flex items-center">
              <img
                src="https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                alt="Dan Farrelly"
                width={40}
                height={40}
                className="rounded-full"
                style={{ objectFit: 'cover' }}
              />
              <div className="ml-3">
                <p className="font-semibold text-gray-900 text-sm">Dan Farrelly</p>
                <p className="text-gray-600 text-xs">CTO / Inngest</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}