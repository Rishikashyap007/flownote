import { Github, Layers, Linkedin, Twitter } from "lucide-react";
import { ReactNode } from "react";

export const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12">
    <div className=" mx-auto px-10 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-white">FlowNote</span>
          </div>
          <p className="text-sm">
            Secure task and notes management with intelligent draft safety.
          </p>
        </div>
        <FooterColumn
          title="Product"
          links={["Features", "Security", "Pricing", "Updates"]}
        />
        <FooterColumn
          title="Company"
          links={["About", "Blog", "Careers", "Contact"]}
        />
        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>
          <div className="flex space-x-4">
            {/* <SocialLink icon={<Twitter />} /> */}
            <SocialLink icon={<Github />} />
            {/* <SocialLink icon={<Linkedin />} /> */}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm">
        <p>© 2026 FlowNote. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 sm:mt-0">
          <a href="#" className="hover:text-emerald-400 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-emerald-400 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-emerald-400 transition-colors">
            Security
          </a>
        </div>
      </div>
    </div>
  </footer>
);

type FooterColumn ={
  title:string,
  links:string[]
}

const FooterColumn = ({ title, links }:FooterColumn) => (
  <div>
    <h4 className="text-white font-semibold mb-4">{title}</h4>
    <ul className="space-y-2 text-sm">
      {links.map((link, index) => (
        <li key={index}>
          <a href="#" className="hover:text-emerald-400 transition-colors">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

type SocialLinkProp ={
  icon: ReactNode
}
const SocialLink = ({ icon }:SocialLinkProp) => (
  <a href="https://github.com/Rishikashyap007" className="hover:text-emerald-400 transition-colors">
    <div className="w-5 h-5">{icon}</div>
  </a>
);
