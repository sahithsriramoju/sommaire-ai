import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = FlatCompat({
  baseDirectory: __dirname
})
const eslintConfig = {
  ...compat.config({
    extends: [
      'next/core-web-vitals',
      'next/typescript',
      'prettier',
    ],
    plugins: [
      'prettier',
    ],
    rules: {
      'prettier/prettier': 'error', // treat prettier formatting deviations as ESLint errors.
      'react/no-escape-entities': 'off' // disables the react rule that warns about HTML
      // entities in JSX being escaped; useful if your code intentionally includes them
      //example - with the rule enabled, we have to escape entities like below
      /*
      export function Example() {
        return (
          <p>It&apos;s &quot;fine&quot; that 5 &gt; 4.</p>
        );
      }
      with the rule disabled, we can write the code like below
      export function Example() {
        return (
          <p>It's "fine" that 5 > 4.</p>
         );
      }
      */
    },
  })
}
/*defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);
*/

export default eslintConfig;
