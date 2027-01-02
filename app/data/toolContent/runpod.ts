import type { ToolContent } from '~/types/toolContent'

export const runpodContent: ToolContent = {
  overview: `Runpod offers access to GPUs through Pods and Serverless workers. A Pod gives you an environment where you can install dependencies, run a notebook and inspect files during development. A Serverless endpoint makes more sense once the work can be described as a repeatable job with a defined input and output.

A notebook you use all afternoon and an image service that gets ten requests overnight have different idle costs. Run a small batch on a Pod, record setup and download time, then compare the same work on a cold endpoint. Keep a copy of the input and model version for a fair comparison.

## When you need a Pod

A developer experimenting with image classification may change the preprocessing code several times, inspect misclassified examples and run the same batch again. Keeping an interactive environment available avoids rebuilding it between experiments. The trade-off is that an allocated machine can sit unused while the developer reads results or waits for a new dataset.

Before starting a long run, identify where the inputs, checkpoints and final output will be stored. A directory inside a running container and a persistent volume can have very different lifetimes. Confirm the storage behavior for the selected setup. Save a small checkpoint, stop the test environment and prove you can resume from a fresh one before trusting it with a weekend of work.

## What happens before the first result

On a Serverless endpoint, a worker starting from cold has to initialize its container and load what the handler needs. Large model files and one-time setup can account for much of the delay. Runpod’s troubleshooting guide describes options such as caching models, keeping workers available and extending the idle timeout.

Those choices trade waiting time for resources. A research team submitting a batch before lunch may be comfortable waiting for the first worker. Somebody expecting a result while looking at a web page may abandon the request. Measure the wait from the user’s perspective. A fast inference time in the worker log can coexist with a long queue and a slow upload.

## Comparing the cost of useful work

Keep a record of how many jobs completed successfully, how long the machine was allocated and how much storage remained between runs. Include work you repeated after a failure. A faster GPU can have a higher hourly price and still process a batch at a lower overall cost if it cuts the elapsed time enough.

For a first deployment, try a small steady stream, an idle period and a short burst of requests. Look at peak memory use and the time taken by the slowest jobs, alongside the average. Select the least expensive configuration that can meet your actual deadline and recover cleanly when a worker fails. That gives you a baseline for deciding when extra capacity is worth paying for.`,
  sources: [
    { label: 'Runpod website', url: 'https://www.runpod.io' },
    { label: 'Managing cold starts and worker issues', url: 'https://docs.runpod.io/serverless/troubleshooting' },
  ],
}
