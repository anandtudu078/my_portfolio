import assert from "node:assert/strict";
import { test } from "node:test";
import { getProjectsForTechnology, projects, techStack } from "./data.ts";

test("matches only projects that list the selected technology", () => {
  assert.deepEqual(
    getProjectsForTechnology("Next.js").map(({ slug }) => slug),
    ["guardians-ai", "warmpath-india"],
  );
  assert.deepEqual(
    getProjectsForTechnology(" prisma ").map(({ slug }) => slug),
    ["warmpath-india"],
  );
  assert.deepEqual(
    getProjectsForTechnology("POSTGRESQL").map(({ slug }) => slug),
    ["warmpath-india"],
  );
});

test("returns no case studies for technologies without project evidence", () => {
  assert.deepEqual(getProjectsForTechnology("Google GenAI"), []);
  assert.deepEqual(getProjectsForTechnology("WebSockets"), []);
  assert.deepEqual(getProjectsForTechnology("   "), []);
});

test("categorizes every technology listed by each project", () => {
  const categorizedTechnologies = new Set(
    techStack.flatMap((category) => category.technologies),
  );

  for (const project of projects) {
    for (const technology of project.techStack) {
      assert.ok(
        categorizedTechnologies.has(technology),
        `${technology} from ${project.title} should have a category`,
      );
    }
  }
});