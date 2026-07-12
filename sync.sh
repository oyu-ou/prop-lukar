#!/usr/bin/bash

# Define SSH data form remote host
REMOTE_HOST=p704797.mittwaldserver.info
REMOTE_USER=p704797
REMOTE_PASS="Wy4.U5pc8.xVZ-k"

# Define database data from remote database host
REMOTE_DB_HOST=db002802.mydbserver.com
REMOTE_DB_NAME=usr_p704797_2
REMOTE_DB_USER=p704797d1
REMOTE_DB_PASS="uP7Kf,+S3fmPht"

# Define public directory on remote system
REMOTE_PUBLIC_FILES='html/wordpress/'

# Define path for local public files
LOCAL_PUBLIC_FILES='./'

# Define database dump location on remote system
DUMP_PATH='backup/manual/'

# Define database dump file name
DATABASE_FILE='db-db.sql.gz'

# Define target local database name
DATABASE_TARGET='db'

# Sync public files from remote system to local development
rsync -auvz -e "ssh -i ~/.ssh/backup_server_id_rsa" $REMOTE_USER@$REMOTE_HOST:$REMOTE_PUBLIC_FILES $LOCAL_PUBLIC_FILES

# Create database dump on remote system
ssh -i ~/.ssh/backup_server_id_rsa $REMOTE_USER@$REMOTE_HOST "cd $DUMP_PATH; mysqldump --no-tablespaces --host=$REMOTE_DB_HOST --port=3306 --user=$REMOTE_DB_USER --password=$REMOTE_DB_PASS $REMOTE_DB_NAME | gzip -9 > $DATABASE_FILE"

# Sync database dump from remote system to local development
rsync -auvz -e "ssh -i ~/.ssh/backup_server_id_rsa" $REMOTE_USER@$REMOTE_HOST:$DUMP_PATH$DATABASE_FILE .

# Remove database dump from remote system
ssh -i ~/.ssh/backup_server_id_rsa $REMOTE_USER@$REMOTE_HOST "cd $DUMP_PATH; rm $DATABASE_FILE"

# Import database in local development
ddev import-db --database=$DATABASE_TARGET -f $DATABASE_FILE

# Special handling for wordpress to update domain settings after remote import
ddev import-db --no-drop --database=$DATABASE_TARGET -f update_domain.sql