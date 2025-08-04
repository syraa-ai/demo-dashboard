import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Navbar from '@/components/Navbar';
export default function PlansPage() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-12 pt-28">
        <h1 className="text-4xl font-bold text-center mb-4">Simple, transparent pricing</h1>
        <p className="text-xl text-center text-muted-foreground mb-12">
          Choose the plan that best fits your needs
        </p>

        {/* Monthly/Yearly Toggle */}
        <div className="flex justify-center mb-10">
          <Tabs defaultValue="yearly" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly <span className="text-xs text-green-600 ml-1">(Save 20%)</span></TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Starter Plan */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Starter</CardTitle>
              <CardDescription>For small to medium sized clinics with decent call volume</CardDescription>
              <div className="text-4xl font-bold mt-4">
                $14,999 <span className="text-lg font-normal text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-muted-foreground">billed annually</p>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Dedicated Phone Number with your Area Code</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Up to 150 inbound calls/month</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Up to 500 outbound calls/month</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Call summaries, transcripts and recordings</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Appointment scheduling & reminders</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Email alerts on qualified leads</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Real-time transfers with disposition</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Automated follow-ups</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Intake forms (integrated with payments)</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> EHR & Clio Integration (Example)</li>
              </ul>
              <p className="text-xs text-muted-foreground pt-4">
                This is like hiring 10 receptionists & intake specialists for the price of one.
                They work 24/7/365, never call in sick, and never ask for a raise.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <a href="https://forms.gle/1gzPVCFaK9wioX9Z8" target="_blank" rel="noopener noreferrer">Get Started</a>
              </Button>
            </CardFooter>
          </Card>

          {/* Enterprise Plan */}
          <Card className="flex flex-col border-primary">
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <CardDescription>Custom-built intake solution and patient management for complex or high-volume clinic operations</CardDescription>
              <div className="text-4xl font-bold mt-4">
                $44,999 <span className="text-lg font-normal text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-muted-foreground">starting at, billed annually</p>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Up to 1500 inbound calls/month</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Upto 2500 outbound calls/month</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Custom AI voice agent trained on your brand</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> On-site or remote integration support</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Call scoring, voicemail fallback, escalation tree</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Multiple Phone Numbers & IVR</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> SLA + analytics dashboard</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> HIPAA Compliant Infrastructure</li>
                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500" /> Integration with Salesforce, or any other tools you use</li>
              </ul>
              <p className="text-xs text-muted-foreground pt-4">
                Enterprise is built for clinics that handle 100+ new patients a week. If you already spend more than $100k on call center infrastructure, appointment setting, and intake specialists.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <a href="https://forms.gle/1gzPVCFaK9wioX9Z8" target="_blank" rel="noopener noreferrer">Contact Sales</a>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Optional Add-ons */}
        <h2 className="text-3xl font-bold text-center mb-8">Optional Add-ons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Additional Call Packs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">$0.99 per call minute</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Dedicated Line Setup</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">$18/month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Custom AI Voice Cloning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">$1,500 one-time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Live Agent Fallback</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">Ask us for details</p>
            </CardContent>
          </Card>
        </div>

        {/* Frequently Asked Questions */}
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto mb-16">
          <AccordionItem value="item-1">
            <AccordionTrigger>Do I need to sign a long-term contract?</AccordionTrigger>
            <AccordionContent>
              No, our Starter plans are month-to-month with no long-term commitment required. However, choosing our annual billing option provides significant savings with our 20% discount. Enterprise plans typically involve an annual agreement.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>What happens if I exceed my monthly call limits?</AccordionTrigger>
            <AccordionContent>
              If you exceed your plan's included call volume, additional usage is billed at a transparent per-minute rate (see Optional Add-ons). We'll notify you proactively if you're approaching your limits. You can also upgrade your plan at any time.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Can I customize the AI voice for my business?</AccordionTrigger>
            <AccordionContent>
              Yes! Our Enterprise plan includes options for custom AI voice training to match your brand's tone and style. We also offer a Custom AI Voice Cloning add-on for further personalization.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>What's included in the setup fee?</AccordionTrigger>
            <AccordionContent>
              The setup fee covers the initial configuration of your dedicated phone number(s), basic AI agent setup based on your requirements, integration assistance for standard tools (like EHR/Clio on Starter), and onboarding support to get your team started. Enterprise setup is more comprehensive and tailored.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger>How do I know which plan is right for my business?</AccordionTrigger>
            <AccordionContent>
              The Starter plan is ideal for most small to medium-sized clinics looking to automate intake and improve efficiency. The Enterprise plan is designed for larger practices, multi-location clinics, or those with complex workflows and high call volumes requiring custom solutions and dedicated support. Contact our sales team for a consultation!
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-6">
            <AccordionTrigger>Can I upgrade or downgrade my plan later?</AccordionTrigger>
            <AccordionContent>
              Absolutely. You can upgrade your plan at any time to access more features or higher call volumes. Downgrades are typically processed at the end of your current billing cycle (monthly or annually).
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-7">
            <AccordionTrigger>What integrations are included in each plan?</AccordionTrigger>
            <AccordionContent>
              The Starter plan includes standard integrations with popular EHR systems and practice management software like Clio (adjust as needed). The Enterprise plan offers custom integration capabilities with virtually any system, including Salesforce, custom databases, and more, supported by our integration team.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-8">
            <AccordionTrigger>How does the Live Agent Fallback add-on work?</AccordionTrigger>
            <AccordionContent>
              The Live Agent Fallback allows calls to be seamlessly transferred to a human agent if the AI encounters a situation it cannot handle, based on predefined escalation rules. This ensures complex or sensitive patient inquiries are always addressed appropriately. Contact us for pricing and details.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-9">
            <AccordionTrigger>Is there a trial period available?</AccordionTrigger>
            <AccordionContent>
              We don't offer a free trial due to the setup involved, but we do offer personalized demos to showcase how Syrra Health can specifically benefit your practice. Contact our sales team to schedule one.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-10">
            <AccordionTrigger>What's the difference between inbound and outbound calls?</AccordionTrigger>
            <AccordionContent>
              Inbound calls are calls received by your dedicated Syrra Health number (e.g., new patient inquiries). Outbound calls are calls initiated by the AI agent (e.g., appointment reminders, follow-ups, information requests). Both are handled by the AI according to your configured workflows.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16 rounded-lg">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-lg mb-8">
              Contact our team today to discuss which plan is right for your business.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://forms.gle/1gzPVCFaK9wioX9Z8" target="_blank" rel="noopener noreferrer">
                  Talk to Sales →
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-primary border-primary-foreground text-primary-foreground hover:bg-primary/90">
                Schedule a Demo
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
