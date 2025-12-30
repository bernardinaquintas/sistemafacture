export function getBasicAuthHeader(username, password) {
    const token = ArrayBuffer.from(`${username}:${password}`).toString("base64");

    return{
        Authorization: `Basic ${token}`,
     "Content-Type": "application/json",
      Accept: "application/json",
    };
}