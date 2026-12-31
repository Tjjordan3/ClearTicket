window.CLEARTICKET_CASES = [
  {
    id: "outlook-csv",
    label: "Outlook export",
    problemType: "Outlook export to CSV fails with \"Request timed out\" on a 30 day date range.",
    oneLiner: "export failed again",
    capture: "screenshot",
    mock: "outlook",
    extracted: {
      summary: "Outlook is open on a mailbox export. The CSV option is selected for the last 30 days, and the dialog shows Request timed out.",
      facts: [
        { label: "Error text", value: "Request timed out" },
        { label: "App", value: "Microsoft Outlook" },
        { label: "Version", value: "not provided" },
        { label: "Settings visible", value: "Export to CSV, date range Last 30 days" },
        { label: "Account shown", value: "j.patel@northline.example" }
      ],
      redactions: [
        {
          type: "Email address",
          original: "j.patel@northline.example",
          replacement: "[redacted email]"
        }
      ],
      reviewNote: "The user reviews redactions before submitting. They can remove anything else the pass missed.",
      gaps: ["Outlook version", "Device and operating system", "How many people are affected"]
    },
    followUps: [
      {
        question: "What were you trying to do?",
        answer: "Export the last 30 days of mail to a CSV for the month-end report."
      },
      {
        question: "What changed?",
        answer: "Nothing I know of. The same export worked last month."
      },
      {
        question: "Does it happen every time?",
        answer: "Yes, every time I pick 30 days. A 7 day export still finishes."
      }
    ],
    ticket: {
      title: "Outlook CSV export fails with \"Request timed out\" on a 30-day range",
      requesterDescription: "export failed again",
      errorText: "Request timed out",
      appAndVersion: "Microsoft Outlook, version not provided",
      deviceAndOs: "not provided",
      stepsToReproduce: "Open Outlook, start Export to CSV, choose Last 30 days, and run the export. The dialog returns Request timed out.",
      whatChanged: "Nothing the user knows of. The same export worked last month.",
      alreadyTried: "Retried the 30-day export. A 7-day CSV export still completes.",
      peopleAffected: "not provided",
      urgency: "Normal. Mail still opens, but the 30-day CSV needed for reporting fails every time."
    }
  },
  {
    id: "vpn-photo",
    label: "VPN photo",
    problemType: "VPN client error code on a home laptop, photographed off a monitor at an angle.",
    oneLiner: "vpn won't connect",
    capture: "phone-photo",
    mock: "vpn",
    extracted: {
      summary: "A phone photo of a laptop screen, taken at an angle. A VPN client named HarborLink shows error HL-4419 and a failed connection state.",
      facts: [
        { label: "Error text", value: "Unable to establish a secure tunnel. Error HL-4419" },
        { label: "App", value: "HarborLink VPN" },
        { label: "Version", value: "not provided" },
        { label: "Settings visible", value: "Profile: Northline Office. Status: Disconnected" },
        { label: "Device", value: "Laptop, model not provided" },
        { label: "Operating system", value: "not provided" }
      ],
      redactions: [],
      reviewNote: "The user reviews redactions before submitting. They can remove anything else the pass missed.",
      gaps: ["VPN client version", "Laptop model", "Operating system", "How many people are affected"]
    },
    followUps: [
      {
        question: "What were you trying to do?",
        answer: "Connect from home so I can open the shared drive."
      },
      {
        question: "What changed?",
        answer: "The home router was restarted this morning. VPN worked last night."
      },
      {
        question: "Does it happen every time?",
        answer: "Yes. Every connect attempt from this laptop fails with the same code."
      }
    ],
    ticket: {
      title: "HarborLink VPN fails from a home laptop with error HL-4419",
      requesterDescription: "vpn won't connect",
      errorText: "Unable to establish a secure tunnel. Error HL-4419",
      appAndVersion: "HarborLink VPN, version not provided",
      deviceAndOs: "Home laptop, model not provided, operating system not provided",
      stepsToReproduce: "On the home laptop, open HarborLink VPN, select the Northline Office profile, and connect. The client stays disconnected and shows Error HL-4419.",
      whatChanged: "The home router was restarted this morning. VPN worked last night.",
      alreadyTried: "Retried the connection. Other steps not provided.",
      peopleAffected: "not provided",
      urgency: "High. The user cannot reach the shared drive from home, and every attempt fails with the same code."
    }
  },
  {
    id: "printer-offline",
    label: "Printer offline",
    problemType: "Printer showing offline in Windows while the printer display says ready.",
    oneLiner: "printer is broken",
    capture: "screenshot",
    mock: "printer",
    extracted: {
      summary: "Windows printer settings show Office LaserJet as Offline. A second pane of the same capture shows the printer display reading Ready.",
      facts: [
        { label: "Error text", value: "Office LaserJet - Offline" },
        { label: "App", value: "Windows printer settings" },
        { label: "Version", value: "not provided" },
        { label: "Settings visible", value: "Printer status Offline in Windows. Printer panel says Ready." },
        { label: "Device", value: "Office LaserJet on this PC" },
        { label: "Operating system", value: "Windows 11" }
      ],
      redactions: [],
      reviewNote: "The user reviews redactions before submitting. They can remove anything else the pass missed.",
      gaps: ["Printer driver version", "How many people are affected", "What was already tried"]
    },
    followUps: [
      {
        question: "What were you trying to do?",
        answer: "Print the afternoon invoices from this PC."
      },
      {
        question: "What changed?",
        answer: "Nothing I changed. It printed this morning."
      },
      {
        question: "Does it happen every time?",
        answer: "Yes. Every job sits in the queue. The printer screen still says Ready."
      }
    ],
    ticket: {
      title: "Windows shows Office LaserJet offline while the printer panel says Ready",
      requesterDescription: "printer is broken",
      errorText: "Office LaserJet - Offline",
      appAndVersion: "Windows printer settings, driver version not provided",
      deviceAndOs: "Office LaserJet, Windows 11",
      stepsToReproduce: "From this Windows 11 PC, send a print job to Office LaserJet. Windows reports the printer Offline. The printer display still says Ready.",
      whatChanged: "Nothing the user changed. The printer worked this morning.",
      alreadyTried: "not provided",
      peopleAffected: "not provided",
      urgency: "High. Invoice printing is blocked on this PC even though the printer itself reports Ready."
    }
  },
  {
    id: "teams-mic",
    label: "Teams audio",
    problemType: "Teams meeting where the user can hear everyone and nobody can hear them.",
    oneLiner: "nobody can hear me",
    capture: "screenshot",
    mock: "teams",
    extracted: {
      summary: "A Teams meeting is in progress. Other participants show as speaking. The requester can hear the room, but the meeting bar shows the microphone set to Speakers (Room Audio) and a warning that the mic is not picking up voice.",
      facts: [
        { label: "Error text", value: "Your microphone isn't picking up sound" },
        { label: "App", value: "Microsoft Teams" },
        { label: "Version", value: "not provided" },
        { label: "Settings visible", value: "Microphone: Speakers (Room Audio). Speaker: Headset." },
        { label: "Device", value: "not provided" },
        { label: "Operating system", value: "not provided" }
      ],
      redactions: [],
      reviewNote: "The user reviews redactions before submitting. They can remove anything else the pass missed.",
      gaps: ["Teams version", "Device and operating system", "How many people are affected"]
    },
    followUps: [
      {
        question: "What were you trying to do?",
        answer: "Join the client check-in and talk through the open jobs."
      },
      {
        question: "What changed?",
        answer: "I plugged in a headset right before the meeting."
      },
      {
        question: "Does it happen every time?",
        answer: "Yes, in every meeting today. I can hear them. They cannot hear me."
      }
    ],
    ticket: {
      title: "Teams meeting: requester can hear others, others cannot hear the requester",
      requesterDescription: "nobody can hear me",
      errorText: "Your microphone isn't picking up sound",
      appAndVersion: "Microsoft Teams, version not provided",
      deviceAndOs: "not provided",
      stepsToReproduce: "Join a Teams meeting with the headset plugged in. Confirm Speaker is Headset and Microphone is Speakers (Room Audio). The user hears other participants. Other participants hear no voice from the user.",
      whatChanged: "The user plugged in a headset right before the meeting.",
      alreadyTried: "Stayed in the meeting and retried talking. Other steps not provided.",
      peopleAffected: "not provided",
      urgency: "High. The user is in a live client meeting and cannot be heard."
    }
  },
  {
    id: "windows-update",
    label: "Update rollback",
    problemType: "Windows update that fails and rolls back, same error two days in a row.",
    oneLiner: "it failed again",
    capture: "screenshot",
    mock: "update",
    extracted: {
      summary: "Windows Update shows a failed cumulative update. The screen says the update could not be installed, error 0x800f0922, and that Windows is undoing changes.",
      facts: [
        { label: "Error text", value: "We couldn't install this update. Error 0x800f0922. Undoing changes." },
        { label: "App", value: "Windows Update" },
        { label: "Version", value: "Cumulative Update KB5034123" },
        { label: "Settings visible", value: "Install failed. Rollback in progress." },
        { label: "Device", value: "not provided" },
        { label: "Operating system", value: "Windows 11" }
      ],
      redactions: [],
      reviewNote: "The user reviews redactions before submitting. They can remove anything else the pass missed.",
      gaps: ["Device name or model", "How many people are affected"]
    },
    followUps: [
      {
        question: "What were you trying to do?",
        answer: "Install the Windows update Windows asked me to run before I could restart."
      },
      {
        question: "What changed?",
        answer: "Windows started offering this update two days ago. Nothing else changed."
      },
      {
        question: "Does it happen every time?",
        answer: "Yes. It failed yesterday and again today with the same error, then rolled back."
      }
    ],
    ticket: {
      title: "Windows 11 update KB5034123 fails with 0x800f0922 and rolls back",
      requesterDescription: "it failed again",
      errorText: "We couldn't install this update. Error 0x800f0922. Undoing changes.",
      appAndVersion: "Windows Update, Cumulative Update KB5034123",
      deviceAndOs: "Device not provided, Windows 11",
      stepsToReproduce: "Open Windows Update and install Cumulative Update KB5034123. The install fails with error 0x800f0922, then Windows undoes changes.",
      whatChanged: "Windows began offering this update two days ago. Nothing else changed.",
      alreadyTried: "Retried the update. It failed yesterday and again today, then rolled back.",
      peopleAffected: "not provided",
      urgency: "Normal. The PC still starts, but the same update has failed and rolled back two days in a row."
    }
  }
];
