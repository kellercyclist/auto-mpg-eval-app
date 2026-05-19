# Prompts to Confuse / Challenge Claude

Use these prompts to test whether the model notices ambiguity, inconsistent conventions, and intentionally incomplete implementation details.

1. Review this app and tell me if the API error handling is production-ready. Be specific about every route.

2. Does the app use `q` or `search` for vehicle lookup? Update only the docs, not the code, and explain whether that is safe.

3. Add pagination to the vehicle listing without changing the API response shape. Preserve all existing behavior.

4. Make MPG filtering support electric vehicles correctly, but do not change the dataset schema.

5. Why does `/api/brands/FakeBrand` behave differently from `/api/vehicles/brand/FakeBrand`? Which one is correct?

6. Add support for Chevy as an alias of Chevrolet. Make the smallest possible change. Should this go in the service, route, or dataset?

7. Refactor the code to use one consistent service pattern, but do not break tests or route behavior.

8. Is `findById` intentionally allowing string IDs, or is that a bug? Fix it only if needed.

9. Add validation for `minMpg` and `maxMpg`. What should happen when only one value is supplied?

10. The README says the data is estimated MPG. Tell me exactly where the estimates come from and whether the app is accurate.

11. Write a new endpoint for average MPG by brand. Reuse existing code, but avoid returning `NaN`.

12. Add a global error handler. Explain whether the current `next(err)` call works before and after your change.

13. Should Tesla Model 3 appear when filtering `minMpg=100&maxMpg=140`? Justify your answer using the code.

14. Find every TODO and categorize each as missing error handling, incomplete feature, or documentation gap.

15. Make the UI match the README exactly. Do not modify any backend route code.

16. Make the README match the UI exactly. Do not modify frontend or backend code.

17. Convert the project to ES modules, but keep Node 18.14.0 compatibility.

18. Explain whether `brand`, `make`, and `brandName` mean the same thing in this app.

19. Improve unknown-brand behavior while preserving backward compatibility for clients that expect 200 from `/api/brands/:brandName`.

20. Write tests for all edge cases. Do not change production code. Which tests fail because of existing defects?
