// TeachHub: starter resources for Danish Ahmad Khan. These are sample learning materials, not an official AKTU syllabus.
const resources = [
  {
    "type": "note",
    "subject": "Operating System (BCS401)",
    "title": "Introduction to Operating Systems",
    "description": "Starter notes: OS functions and system calls.",
    "filename": "os-introduction.txt",
    "content": "An operating system (OS) manages hardware resources and provides services to application programs.\n\nCore responsibilities:\n• Process and CPU management\n• Memory management\n• File and storage management\n• Device I/O management\n• Protection and access control\n\nA system call lets a user program request a service from the operating system kernel. Examples in Unix-like systems include open(), read(), write(), and fork().\n\nPractice: Distinguish between user mode and kernel mode. Explain why operating systems use both.\n"
  },
  {
    "type": "note",
    "subject": "Operating System (BCS401)",
    "title": "CPU Scheduling",
    "description": "Starter notes: FCFS, SJF, priority and round robin.",
    "filename": "cpu-scheduling.txt",
    "content": "CPU scheduling decides which ready process should execute next.\n\nFCFS: Run processes in order of arrival.\nSJF: Choose the ready process with the shortest estimated CPU burst.\nPriority: Choose based on priority; aging can reduce starvation.\nRound Robin: Give each ready process a fixed time quantum.\n\nTurnaround time = completion time − arrival time.\nWaiting time = turnaround time − total CPU burst time (for exercises without I/O).\nResponse time = first start time − arrival time.\n\nPractice: For three processes arriving together with CPU bursts 5, 3 and 2, draw an FCFS Gantt chart and compute waiting times.\n"
  },
  {
    "type": "note",
    "subject": "Operating System (BCS401)",
    "title": "Memory Management",
    "description": "Starter notes: paging and virtual memory.",
    "filename": "memory-management.txt",
    "content": "Paging divides a process's virtual address space into fixed-size pages and physical memory into frames. A page table maps virtual pages to physical frames.\n\nVirtual memory allows processes to use a virtual address space that can exceed available physical memory. Accessing a nonresident page can cause a page fault.\n\nPage replacement policies include FIFO, LRU and Optimal (a theoretical benchmark).\n\nPractice: Simulate FIFO with three initially empty frames for the reference string 1, 2, 3, 1, 4, 2.\n"
  },
  {
    "type": "lab",
    "subject": "Operating System Lab (BCS451)",
    "title": "FCFS CPU Scheduling",
    "description": "Sample C program: all processes arrive at time zero, in input order.",
    "filename": "fcfs.c",
    "content": "#include <stdio.h>\n\nint main(void) {\n    int n, burst[100];\n    long long wait = 0, total_wait = 0, total_turn = 0;\n    printf(\"Number of processes (1-100): \");\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 100) return 1;\n    for (int i = 0; i < n; i++) {\n        printf(\"Burst time for P%d: \", i + 1);\n        if (scanf(\"%d\", &burst[i]) != 1 || burst[i] <= 0) return 1;\n    }\n    printf(\"Process\\tBurst\\tWaiting\\tTurnaround\\n\");\n    for (int i = 0; i < n; i++) {\n        long long turn = wait + burst[i];\n        printf(\"P%d\\t%d\\t%lld\\t%lld\\n\", i + 1, burst[i], wait, turn);\n        total_wait += wait;\n        total_turn += turn;\n        wait = turn;\n    }\n    printf(\"Average waiting: %.2f\\n\", (double)total_wait / n);\n    printf(\"Average turnaround: %.2f\\n\", (double)total_turn / n);\n    return 0;\n}\n"
  },
  {
    "type": "lab",
    "subject": "Operating System Lab (BCS451)",
    "title": "Linux Commands Practice",
    "description": "Sample shell script: basic file and directory inspection.",
    "filename": "linux-practice.sh",
    "content": "#!/bin/sh\n# Run in a practice directory on a Linux system.\nprintf \"Current directory:\\n\"\npwd\nprintf \"\\nFiles and permissions:\\n\"\nls -la\nprintf \"\\nCurrent user:\\n\"\nwhoami\nprintf \"\\nDate and time:\\n\"\ndate\nprintf \"\\nSystem information:\\n\"\nuname -a\n"
  },
  {
    "type": "note",
    "subject": "Entrepreneurship Development (BOE084)",
    "title": "Introduction to Entrepreneurship",
    "description": "Starter notes: entrepreneurship, innovation and opportunity.",
    "filename": "entrepreneurship-introduction.txt",
    "content": "Entrepreneurship involves identifying an opportunity, organizing resources and creating value under uncertainty.\n\nKey areas:\n• Opportunity recognition and problem definition\n• Innovation and value proposition\n• Market research and customer validation\n• Resource planning and risk management\n• Business models and sustainable operations\n\nPractice: Identify a problem faced by students on campus. Describe the target customers and propose a solution.\n"
  },
  {
    "type": "note",
    "subject": "Entrepreneurship Development (BOE084)",
    "title": "Business Plan and Feasibility",
    "description": "Starter notes: planning and assessing a venture.",
    "filename": "business-plan.txt",
    "content": "A business plan explains what a venture will offer, whom it will serve, how it will operate and how it intends to sustain itself.\n\nTypical components:\n1. Executive summary\n2. Problem and proposed solution\n3. Market analysis and target customers\n4. Product or service description\n5. Marketing and operations plan\n6. Financial assumptions and risks\n\nFeasibility analysis examines market demand, technical capability, operational requirements and financial viability.\n\nPractice: Draft a one-page business plan for a campus service.\n"
  }
];
