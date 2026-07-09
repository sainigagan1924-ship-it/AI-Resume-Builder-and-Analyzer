import { Link } from "react-router-dom";
import { Button } from "../components/ui";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-white px-6 text-center"><div><p className="text-8xl font-black gradient-text">404</p><h1 className="mt-4 text-4xl font-black">Page not found</h1><p className="mt-3 text-slate-500">This resume path does not exist.</p><Link to="/dashboard"><Button className="mt-8">Back to dashboard</Button></Link></div></main>;
}
