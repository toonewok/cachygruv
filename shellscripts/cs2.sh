#!/bin/bash
ptype=$1
winfile=~/Documents/shfiles/cs2/wins
csfile=~/Documents/shfiles/cs2/cs2
datestamp=`date "+%B %d, %Y"`
red='\033[0;31m'
green='\033[0;32m'

#echo -e ${red} this should be red
#echo -e ${green} this should be green

prev_func()
{
wincur=$(cat $winfile)
	
echo -e $green CS2 Comp Wins: $wincur
	if [ $linecur == 1 ] 
	then	
		ogcomp=$(sed '1!d' $csfile)
		echo -e $green $ogcomp
		linecur=2
	fi

while [ $linecur -le $linecnt ]
do
	linetext=$(sed $linecur'!d' $csfile)
	winval=$(sed $linecur'!d' $csfile | cut -d\/ -f2 | cut -d ' ' -f1)
#debug	echo winval is $winval	
	if [ $wincur -ge $winval ] 
	then
		if [[ $linetext != *"done"* ]]
		then

			newlinetext="$linetext - done $datestamp"
			safe_text=$(printf '%s\n' "$newlinetext" | sed 's/[&/\]/\\&/g')
			sed -i "$linecur s/.*/$safe_text/" $csfile
			linetext=$(sed $linecur'!d' $csfile)
		fi
		echo -e $green $linetext
	
	else

		echo -e $red $linetext

	fi
		
	linecur=$((linecur + 1))
done	
}

###begin 'main lol'
wincur=$(cat $winfile)
linecur=1
linecnt=$(wc -l $csfile | cut -d ' ' -f1)

#debug echo line count - $linecnt

if [[ -z $ptype || $ptype = "p" ]] 
then

	prev_func

elif [ $ptype = "a" ] || [ $ptype = "all" ]
then

	newval=$((wincur + 1))
	echo $newval > $winfile
	prev_func

fi


