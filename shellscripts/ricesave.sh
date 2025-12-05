#/bin/bash

ip=$1
rice=$2

oldip=~/Documents/shfiles/rice/oldip
oldrice=~/Documents/shfiles/rice/oldrice

if [ -z "$ip" ]; then

	ip=`cat $oldip`
	rice=`cat $oldrice`

else

	echo $ip > $oldip
	echo $rice > $oldrice
fi

rpath=~/Projects/rice/$rice

rm -rf $rpath/dotconfig/*

sftp user@$ip<<EOF
get /home/user/rice/.zshrc $rpath
get -r /home/user/rice/* $rpath
EOF






