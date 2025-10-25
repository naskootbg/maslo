import ftp from "basic-ftp"
import fs from "fs"
import path from "path"

const FTP_CONFIG = {
  host: "ftp.maslo1.com",
  user: "nasko@maslo1.com",
  password: "a8104022182",
  secure: false // plain FTP
};

const LOCAL_DIR = "../dist"          // since your script is inside src/
const REMOTE_DIR = "/demo-new"    // change this

async function uploadFolder(client, localDir, remoteDir) {
  const files = fs.readdirSync(localDir)
  for (const file of files) {
    const localPath = path.join(localDir, file)
    const remotePath = `${remoteDir}/${file}`
    const stat = fs.statSync(localPath)

    if (stat.isDirectory()) {
      try {
        await client.ensureDir(remotePath)
      } catch (err) {
        if (!err.message.includes("550")) {
          console.warn("⚠️  Could not ensure directory:", remotePath, err.message)
        }
      }
      await uploadFolder(client, localPath, remotePath)
    } else {
      console.log(`⬆️  Uploading: ${remotePath}`)
      try {
        await client.uploadFrom(localPath, remotePath) // overwrites existing files
      } catch (err) {
        console.warn("⚠️  Upload failed:", remotePath, err.message)
      }
    }
  }
}

async function main() {
  const client = new ftp.Client()
  client.ftp.verbose = true

  try {
    await client.access(FTP_CONFIG)
    await client.ensureDir(REMOTE_DIR)
    await uploadFolder(client, LOCAL_DIR, REMOTE_DIR)
    console.log("✅ Upload complete!")
  } catch (err) {
    console.error("❌ FTP error:", err)
  } finally {
    client.close()
  }
}

main()
