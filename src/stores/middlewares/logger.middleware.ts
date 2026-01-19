const logMiddleware: any = (config: any) => (set: any, get: any, api: any) =>
  config(
    (args: any) => {
      console.log('Previous state: ', get())
      console.log('Applied updates: ', args)
      set(args)
      console.log('Next state: ', get())
    },
    get,
    api
  )

export const logger = logMiddleware as unknown as any;