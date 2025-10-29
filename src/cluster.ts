import { fork, ChildProcess } from 'child_process';

interface ClusterOptions {
  backgroundTaskFile: string;
  clusterSize: number;
  onMessage: (message: string) => void;
  amountToBeProcessed?: number;
}

interface ClusterInstance {
  sendToChild: (message: any) => void;
  killAll: () => void;
}

function roundRoubin(array: ChildProcess[], index = 0): () => ChildProcess {
  return function (): ChildProcess {
    if (index >= array.length) index = 0;

    return array[index++];
  };
}

function initializeCluster({ 
  backgroundTaskFile, 
  clusterSize, 
  onMessage 
}: Omit<ClusterOptions, 'amountToBeProcessed'>): { 
  getProcess: () => ChildProcess; 
  killAll: () => void; 
} {
  const processes = new Map<number, ChildProcess>();
  
  for (let index = 0; index < clusterSize; index++) {
    const child = fork(backgroundTaskFile);
    
    child.on('exit', () => {
      if (child.pid) {
        processes.delete(child.pid);
      }
    });

    child.on('error', error => {
      process.exit(1);
    });

    child.on('message', (message) => {
      if (message !== 'item-done') return;
      onMessage(message);
    });

    if (child.pid) {
      processes.set(child.pid, child);
    }
  }

  return {
    getProcess: roundRoubin([...processes.values()]),
    killAll: () => {
      processes.forEach((child) => child.kill());
    }
  };
}

export function initialize({ 
  backgroundTaskFile, 
  clusterSize, 
  onMessage 
}: ClusterOptions): ClusterInstance {
  const { getProcess, killAll } = initializeCluster({ backgroundTaskFile, clusterSize, onMessage });

  function sendToChild(message: any): void {
    const child = getProcess();
    child.send(message);
  }

  return {
    sendToChild,
    killAll
  };
}
