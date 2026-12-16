function checkPdfSize(sizeInBytes) {
    const limit = 25000000;

    if (!Number.isInteger(sizeInBytes) || sizeInBytes <= 0) {
        return "Invalid file size.";
    }
    if (sizeInBytes > limit) {
        return "The file is larger than 25 MB.";
    }
    return "File size is OK.";
}

console.log(checkPdfSize(20000000));
console.log(checkPdfSize(25000000));
console.log(checkPdfSize(25000001));
