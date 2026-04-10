
import { step } from "inngest";
import { inngest } from "./client";
import { resolve } from "path";

export const simpleGreat = inngest.createFunction(
  
 
  { id: "process-task", triggers: { event: "app/task.created" } },

  async ({ event, step }: any) => {

    const result = await step.run('say-hello', async () => {
  return `Hello, ${event.data.name}${event.data.phone}`


    });

    return result;
  }
);

export const dataProcessor=inngest.createFunction(
  {
    id:'data-processor',
    triggers:{event:"process/data"}
  },
  async ({event,step})=>{
const rowData=await step.run("fetch-data",async()=>{
  console.log("fetchingdata...")
  await new Promise(resolve=>setTimeout(resolve,3000))
  return {users:["alice","Bob","charlia"]}
})
const transform=await step.run("transform-data",async()=>{
  console.log("transform-data")
  return rowData.users.map(user=>user.toUpperCase())
})
const saveData= await step.run("save-data",async()=>{
  console.log("savingData...")
  return transform
})
await new Promise (resolve=>setTimeout(resolve,2000))
return saveData
  }
)


export const emailSender = inngest.createFunction(
  { id: "email-sender",triggers:{event: "email/send"} },
 
  async ({ event, step }) => {
    const { emails } = event.data;
    const results = [];

    for (const email of emails) {
      // Send email
      const result = await step.run(`send-email-${email}`, async () => {
        console.log(`Sending email to ${email}...`);
        // Simulate email API call
        await new Promise(resolve => setTimeout(resolve, 200));
        return { email, status: "sent", timestamp: new Date().toISOString() };
      });

      results.push(result);

      
      if (email !== emails[emails.length - 1]) {
        await step.sleep("rate-limit-delay", "2s");
      }
    }

    return { sent: results.length, results };
  }
);
// app/inngest/functions/approval-workflow.ts


export const approvalWorkflow = inngest.createFunction(
  { 
    id: "approval-workflow",
triggers:{ event: "workflow/start" },
   },
  
  async ({ event, step }) => {
    const { requestId, action } = event.data;

    // Step 1: Process the request
    const processed = await step.run("process-request", async () => {
      console.log(`Processing request: ${action}`);
      return { requestId, action, status: "pending_approval" };
    });

    // Step 2: Wait for approval (up to 1 hour)
    const approval = await step.waitForEvent("wait-for-approval", {
      event: "workflow/approval",
      timeout: "1h",
      match: "data.requestId", // Match on requestId
    });

    if (!approval) {
      return {
        requestId,
        status: "timeout",
        message: "Approval not received within 1 hour"
      };
    }

    // Step 3: Execute approved action
    const result = await step.run("execute-action", async () => {
      if (approval.data.approved) {
        console.log(`Executing approved action: ${action}`);
        return { requestId, status: "completed", action };
      } else {
        return { requestId, status: "rejected", reason: approval.data.reason };
      }
    });

    return result;
  }
);


export const apiFetcher = inngest.createFunction(
  { id: "api-fetcher",  retries:1,
    triggers:{ event: "api/fetch" },
   },
  
  async ({ event, step }) => {
    const { url } = event.data;

    // This will automatically retry if it fails
    const data = await step.run("fetch-api", async () => {
      console.log(`Fetching from ${url}...`);

      // Simulate random failures (for demo)
      if (Math.random() > 0.3) {
        throw new Error("API temporarily unavailable");
      }

      return { url, data: "Success!" };
    });

    return data;
  }
);



export const dailyReport = inngest.createFunction(
  { id: "daily-report", 
    triggers:  { cron: "*/1 * * * *" }, 
  },
  

  async ({ step }) => {
    const report = await step.run("generate-report", async () => {
      const timestamp = new Date().toISOString();
      console.log(`📊 Generating daily report at ${timestamp}`);

   
      return {
        date: new Date().toDateString(),
        metrics: {
          users: Math.floor(Math.random() * 1000),
          revenue: Math.floor(Math.random() * 10000),
        },
        generatedAt: timestamp,
      };
    });

    return report;
  }
);


export const batchProcessor = inngest.createFunction(
  { id: "batch-processor",
     triggers:{ event: "batch/process" },
   },
 
  async ({ event, step }) => {
    const { items } = event.data;

    console.log(`Processing ${items.length} items...`);

    // Process each item (queued automatically)
    const results = await Promise.all(
      items.map((item: string, index: number) =>
        step.run(`process-item-${index}`, async () => {
          console.log(`Processing item: ${item}`);
          await new Promise(resolve => setTimeout(resolve, 500));
          return { item, processed: true, timestamp: new Date().toISOString() };
        })
      )
    );

    return { processed: results.length, results };
  }
);
export const createUser = inngest.createFunction(
  
 
  { id: "create-user", triggers: { event: "create/user" } },

  async ({ event, step }: any) => {
const {email,name}=event.data
console.log(`createUser:${email},${name}`)
     await step.run('send-welcome-email', async () => {
      console.log(`send-welcome email to ${email}....`)
      await new Promise(resolve=>setTimeout(resolve=>1000))
  return {email,name}


    });

    return {email,name};
  }
);



