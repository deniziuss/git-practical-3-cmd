function inFinalMinute(acceptedAt, deadline) {
    if (!acceptedAt) {
        return false;
    }

    const time = Date.parse(acceptedAt);
    const end = Date.parse(deadline);
    return time >= end - 60000 && time < end;
}

const deadline = "2026-12-17T14:00:00+02:00";
console.log(inFinalMinute("2026-12-17T13:58:59+02:00", deadline));
console.log(inFinalMinute("2026-12-17T13:59:00+02:00", deadline));
console.log(inFinalMinute("2026-12-17T13:59:59+02:00", deadline));
console.log(inFinalMinute("2026-12-17T14:00:00+02:00", deadline));
