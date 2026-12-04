const alibi: string = "I dropped you at 'we need to talk' — I did what you were too scared to do.";
const { mkdirSync: ensureFolder, writeFileSync: putText } = await import("node:fs"); const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; ensureFolder(folder, { recursive: true }); putText(folder + "/entry.txt", alibi, "utf8");
