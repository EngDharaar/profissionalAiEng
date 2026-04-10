import { inngest } from "@/app/inngest/client";
import { apiFetcher, approvalWorkflow, batchProcessor, createUser, dailyReport, dataProcessor, emailSender, simpleGreat } from "@/app/inngest/function";
import { serve } from "inngest/next";

export const {POST,GET,PUT}=serve({
 client:inngest,
 functions:[
    simpleGreat,
dataProcessor,
emailSender,
approvalWorkflow,
apiFetcher,
dailyReport,
batchProcessor,
createUser
]
})