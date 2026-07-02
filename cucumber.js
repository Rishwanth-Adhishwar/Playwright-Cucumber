
module.exports={
    default:{
        paths:["src/test/features/**/*.feature"],
        require:["src/test/steps/**/*.ts","src/hooks/hooks.ts","src/hooks/world.ts"],
        requireModule:["ts-node/register"],
        format:["progress-bar","summary","html:reports/cucumber-report.html","json:reports/cucumber-report.json"],
        formatOptions:{snippetInterface:"async-await"},
        publishQuiet:true,
        dryRun:false
    }
};