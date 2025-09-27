import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

export const removeLastContact = async () => {
    const data = await readContacts();
    if (data) {
        const lastElem = data.length - 1;
        const updateData = data.slice(0, lastElem);

        await writeContacts(updateData);
    }
};

removeLastContact();
