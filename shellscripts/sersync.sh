sftp sark@192.168.0.41<<EOF
put -R /home/bailey/ssd/torrents/tvshows/* /hdd/plex/TV\ Shows
put -R /home/bailey/ssd/torrents/movies/* /hdd/plex/Movies
put -R /home/bailey/ssd/torrents/games/* /hdd/games
put -R /home/bailey/ssd/torrents/software/* /hdd/software
put -R /home/bailey/ssd/torrents/roms/switch/* /hdd/ROMs/switch/roms
exit
EOF
cd /home/bailey/ssd/torrents/tvshows
rm -r *
cd /home/bailey/ssd/torrents/movies
rm -r * 
cd /home/bailey/ssd/torrents/games
rm -r *
cd /home/bailey/ssd/torrents/software
rm -r *
cd /home/bailey/ssd/torrents/roms/switch
rm -rf *
