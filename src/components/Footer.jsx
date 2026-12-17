import { site } from '../config/site'
export default function Footer() { return <footer className="muted mt-20 py-10 text-center text-sm">© {new Date().getFullYear()} {site.name}</footer> }
