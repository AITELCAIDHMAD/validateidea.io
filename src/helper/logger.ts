const errorToIgnore: string[] = [];


export function logError(...args: any[]) {

  // Convert all arguments to a single message string
  let message = '';

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    // Handle Error objects
    if (arg instanceof Error) {
      message += `${arg.name}: ${arg.message}`;
      if (arg.stack) {
        message += ` | Stack: ${arg.stack}`;
      }
    }
    // Handle objects and arrays
    else if (typeof arg === 'object' && arg !== null) {
      try {
        message += JSON.stringify(arg);
        // eslint-disable-next-line no-unused-vars
      } catch (e) {
        message += '[Object]';
      }
    }
    // Handle primitive values
    else {
      message += String(arg);
    }

    // Add separator between arguments
    if (i < args.length - 1) {
      message += ' ';
    }
  }

  const botName = "dev";

  // Check if message contains any of the errors to ignore
  if (errorToIgnore.some(error => message.includes(error))) {
    return;
  }

  try {
    fetch("http://s.lafloryal.com:3030/send-message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: `[front-end] ${message}`, bot: botName })
    }).then(() => {
      // do nothing
    }).catch(() => {
      // do nothing
    });
  } catch (error) {
    console.log("Error sending to logger", error);
  }
}
