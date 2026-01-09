const express = require('express'),
	app = express(),
	fs = require('fs'),
	shell = require('shelljs'),

	// Modify the folder path in which responses need to be stored
	folderPath = './Responses/',
	defaultFileExtension = 'json', // Change the default file extension
	bodyParser = require('body-parser'),
	DEFAULT_MODE = 'writeFile',
	path = require('path');

// Create the folder path in case it doesn't exist
shell.mkdir('-p', folderPath);

// Change the limits according to your response size
app.use(bodyParser.json({ limit: '50mb', extended: true }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.get('/', (req, res) => res.send('Hello, I write data to file. Send them requests!'));

app.post('/write', (req, res) => {
	let extension = 'jpg';
	//uniqueIdentifier = req.body.uniqueIdentifier ? typeof req.body.uniqueIdentifier === 'boolean' ? Date.now() : req.body.uniqueIdentifier : false,
	filename = 'data';
	
		options = req.body.options || undefined;
	options = undefined;

    var json = "";
    req.on('readable', function() {
		
		//req.setEncoding('base64');
        json += req.read();
    });

    req.on('end', function() {
		json = json.substring(0, json.length - 4);
		let obj = JSON.parse(json);
		let buffer = Buffer.from(obj.data.data);
		filePath = `${path.join(folderPath, obj.page.toString())}.${extension}`,
		fs.writeFile(filePath, buffer, {encoding: "utf8"}, (err) => {
			if (err) {
				console.log(err);
				res.send('Error');
			}
			else {
				res.send('Success');
			}
		});
    });

	return;
	fs.writeFileSync(filePath, req.body, { encoding: "base64", flush: true }, (err) => {
		if (err) {
			console.log(err);
			res.send('Error');
		}
		else {
			res.send('Success');
		}
	});
});

app.listen(3000, () => {
	console.log('ResponsesToFile App is listening now! Send them requests my way!');
	console.log(`Data is being stored at location: ${path.join(process.cwd(), folderPath)}`);
});