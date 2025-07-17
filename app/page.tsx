import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Portal from "../components/graphics/portal";
import { createPrivyClient } from "../lib/utils";
import { Metadata } from "next";
import { login, signup } from "./actions";

export const metadata: Metadata = {
  title: "Privy Login",
};

export default async function Page() {
  const cookieAuthToken = (await cookies()).get("privy-token");

  if (cookieAuthToken) {
    const client = createPrivyClient();

    try {
      const claims = await client.verifyAuthToken(cookieAuthToken.value);
      console.log("Claims:", claims);

      redirect("/dashboard");
    } catch (error) {
      console.error("Error verifying auth token:", error);
    }
  }

  return (
    <main className="flex min-h-screen min-w-full">
      <div className="flex bg-privy-light-blue flex-1 p-6 justify-center items-center">
        <div>
          <div>
            <Portal style={{ maxWidth: "100%", height: "auto" }} />
          </div>
          <form className="space-y-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h1>Supabase Auth</h1>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email:
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password:
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex space-x-4">
              <button
                formAction={login}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Log in
              </button>
              <button
                formAction={signup}
                className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Sign up
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
