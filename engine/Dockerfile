FROM operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813

# The engine declares its mail library `provided`, so the stock image refuses a mail task
# (ENGINE-09017). These are the artifacts it declares, at the versions its SBOM lists;
# the image loads everything in configuration/userlib.
RUN curl -fsSL -o /operaton/configuration/userlib/commons-email2-jakarta-2.0.0-M1.jar https://repo1.maven.org/maven2/org/apache/commons/commons-email2-jakarta/2.0.0-M1/commons-email2-jakarta-2.0.0-M1.jar && echo "32e11c2b79ce16ec924d38381ce262defbd3a48f5b62ca5f3076bd00ada67ab4  /operaton/configuration/userlib/commons-email2-jakarta-2.0.0-M1.jar" | sha256sum -c -
RUN curl -fsSL -o /operaton/configuration/userlib/commons-email2-core-2.0.0-M1.jar https://repo1.maven.org/maven2/org/apache/commons/commons-email2-core/2.0.0-M1/commons-email2-core-2.0.0-M1.jar && echo "9a674939c8b932247db295360de9ede4131062cc0a7ce7c9581af493f36cdcb1  /operaton/configuration/userlib/commons-email2-core-2.0.0-M1.jar" | sha256sum -c -
RUN curl -fsSL -o /operaton/configuration/userlib/jakarta.mail-2.0.1.jar https://repo1.maven.org/maven2/com/sun/mail/jakarta.mail/2.0.1/jakarta.mail-2.0.1.jar && echo "8988bdbde922ee173db7179e23393dd2258f3b64f708f41082e03f0e0494cc23  /operaton/configuration/userlib/jakarta.mail-2.0.1.jar" | sha256sum -c -
