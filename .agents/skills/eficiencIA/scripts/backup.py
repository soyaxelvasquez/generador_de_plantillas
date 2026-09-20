import sys
import shutil
import os

def print_usage():
    print("Usage: python backup.py [backup|restore|clean] <file_path>")
    sys.exit(1)

if len(sys.argv) < 3:
    print_usage()

action = sys.argv[1].lower()
file_path = os.path.abspath(sys.argv[2])
bak_path = file_path + ".bak"

if action == "backup":
    if not os.path.exists(file_path):
        print(f"Error: File {file_path} does not exist.")
        sys.exit(1)
    shutil.copy2(file_path, bak_path)
    print(f"Backup created successfully: {bak_path}")
elif action == "restore":
    if not os.path.exists(bak_path):
        print(f"Error: Backup file {bak_path} does not exist.")
        sys.exit(1)
    shutil.copy2(bak_path, file_path)
    print(f"File restored successfully from: {bak_path}")
elif action == "clean":
    if os.path.exists(bak_path):
        os.remove(bak_path)
        print(f"Backup cleaned: {bak_path}")
    else:
        print(f"No backup to clean for: {file_path}")
else:
    print_usage()
