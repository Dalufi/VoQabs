const menudiv = document.getElementById("menu");

if (menudiv) {
async function loadWordOfTheDay() {
    // Load the word of the day from the JSON file
    const response = await fetch('assets/WordOfTheDayList.json');
    const words = await response.json();

    // get today's date
    const today = new Date().toDateString();

    //make hash from date
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
        hash += today.charCodeAt(i);
    }

    // calculate index of word of the day
    const index = hash % words.length;

    //chooose word of the day
    const wordOfTheDay = words[index];

    // display the word of the day
    const span = document.getElementById('wordOfTheDay');

    if (span) {
        span.textContent = wordOfTheDay;
    }
}

//load the word of the day when the page loads
loadWordOfTheDay();
}
















//defines variables for the create list
const CreateListMenu = document.getElementById('Create-List-Menu');
const CreateListStep1 = document.getElementById('Create-List-Step1');
const CreateListStep2 = document.getElementById('Create-List-Step2');
const CreateListStep3 = document.getElementById('Create-List-Step3');
const EditMenu = document.getElementById('EditWord');
const Confirmation = document.getElementById('Create-List-Confirmation');
const FinishMenu = document.getElementById('FinishMenu');
let editingList = JSON.parse(localStorage.getItem("editingList")) || null;

const MenuCreate = document.getElementById('MenuCreate');
const startButton = document.getElementById('CreateListStartButton');
const next1Button = document.getElementById('Next1Button');
const Return1 = document.getElementById('Return1');
const Return2 = document.getElementById('Return2');
const Next2Button = document.getElementById('Next2Button');
const Return3 = document.getElementById('Return3');
const AddWordButton = document.getElementById('AddWord');
const Next3Button = document.getElementById('Next3Button');
const Return4 = document.getElementById('Return4');
const Finish = document.getElementById('FinishButton');

// Builds the correct asset URL for the current page location.
function getAssetUrl(path) {
    if (window.location.pathname.includes('/sub-html/')) {
        return '../' + path;
    }
    return path;
}

if (startButton && next1Button && Return1 && Return2 && Next2Button && Return3 && AddWordButton && Next3Button && Return4 && Finish) {

MenuCreate.onclick = function() {

    if (CreateListMenu.classList.contains('hidden') && FinishMenu.classList.contains('hidden')) {
        
        const answer = confirm("Going back to the menu will make you lose all your progress, do you want to procede?");

        if (!answer) {
            return;
        }
    }

    window.open('../index.html', '_self');

}

//event for Start Button
startButton.addEventListener("click", function() {
    CreateListMenu.classList.add('hidden');
    CreateListStep1.classList.remove('hidden');
});

//sets the current list name to an empty string
let currentListName = "";

//Event for the first return button
Return1.addEventListener("click", function() {

    currentListName = "";
    document.getElementById("listName").value = "";

    CreateListMenu.classList.remove('hidden');
    CreateListStep1.classList.add('hidden');
});

//event for the first next button
next1Button.addEventListener("click", function() {
    currentListName = document.getElementById('listName').value;

    //prevents the name to be nothing
    if (currentListName === "") {
        alert("Please enter a name for your list!");
        return;
    }

    CreateListStep1.classList.add('hidden');
    CreateListStep2.classList.remove('hidden');
});

//loads the languages from the JSON file
async function loadLanguages() {
    const language1Select = document.getElementById('language1');
    const language2Select = document.getElementById('language2');

    if (!language1Select || !language2Select) {
        return;
    }

    const response = await fetch(getAssetUrl('assets/LanguageSelection.json'));
    const languages = await response.json();

    const placeholder1 = document.createElement("option");
    placeholder1.textContent = "Select a language...";
    placeholder1.value = "";
    placeholder1.disabled = true;
    placeholder1.selected = true;
    language1Select.appendChild(placeholder1);

    const placeholder2 = document.createElement("option");
    placeholder2.textContent = "Select a language...";
    placeholder2.value = "";
    placeholder2.disabled = true;
    placeholder2.selected = true;
    language2Select.appendChild(placeholder2);

    //load the languages when the page loads
    for (let i = 0; i < languages.length; i++) {
        const language = languages[i];

         //loads options for the first select
         const option1 = document.createElement("option");
         option1.textContent = language.name;
         option1.value = language.code;
         language1Select.appendChild(option1);

        //loads options for the second select
        const option2 = document.createElement("option");
         option2.textContent = language.name;
        option2.value = language.code;
         language2Select.appendChild(option2);
    }

}

loadLanguages();

//event for the second return button
Return2.addEventListener("click", function() {

    currentListName = "";
    document.getElementById("listName").value = "";

    CreateListStep1.classList.remove('hidden');
    CreateListStep2.classList.add('hidden');

    document.getElementById("language1").value = "";
    document.getElementById("language2").value = "";
});

//defines variables for the current languages as empty
let currentLanguage1 = "";
let currentLanguage2 = "";

function setupStep3() {

    const input1 = document.getElementById("word1");
    const input2 = document.getElementById("word2");

    const tableheader1 = document.getElementById("language1Header");
    const tableheader2 = document.getElementById("language2Header");
    const Finishtableheader1 = document.getElementById("language1HeaderFinish");
    const Finishtableheader2 = document.getElementById("language2HeaderFinish");

    const editWord1 = document.getElementById("editWord1");
    const editWord2 = document.getElementById("editWord2");

    const select1 = document.getElementById("language1");
    const select2 = document.getElementById("language2");

    const longName1 = select1.options[select1.selectedIndex].text;
    const longName2 = select2.options[select2.selectedIndex].text;

    input1.placeholder = "Word in " + longName1;
    input2.placeholder = "Word in " + longName2;
    tableheader1.textContent = longName1;
    tableheader2.textContent = longName2;
    editWord1.placeholder = "Edit word in " + longName1;
    editWord2.placeholder = "Edit word in " + longName2;
    Finishtableheader1.textContent = longName1;
    Finishtableheader2.textContent = longName2;

}

//moves to Step 3 when the next button is clicked
Next2Button.addEventListener("click", function() {
    currentLanguage1 = document.getElementById("language1").value;
    currentLanguage2 = document.getElementById("language2").value;

    //prevents the user to not select a language
    if (currentLanguage1 === "" || currentLanguage2 === "") {
        alert("Please select a language for both fields!");
        return;
    }

    //prevents the user to select the same language
    if (currentLanguage1 === currentLanguage2) {
        alert("Please select two different languages!");
        return;
    }

    //moves to Step 3
    CreateListStep2.classList.add('hidden');
    CreateListStep3.classList.remove('hidden');
    setupStep3();
});


const word1Input = document.getElementById("word1");
const word2Input = document.getElementById("word2");
const wordTableBody = document.getElementById("wordTable");
let vocabularyList = [];

//event for the third return button
Return3.addEventListener("click", function() {

    const answer = confirm("Are you sure you want to go back? All unsaved progress will be lost.");

    if (!answer) {
        return;
    }

    currentLanguage1 = "";
    currentLanguage2 = "";

    document.getElementById("language1").value = "";
    document.getElementById("language2").value = "";

    CreateListStep2.classList.remove('hidden');
    CreateListStep3.classList.add('hidden');

    //clears the table when going back to step 2
    wordTableBody.innerHTML = "";
    vocabularyList.length = 0;

});

//event for the add word button
AddWordButton.addEventListener("click", function() {

    const word1 = word1Input.value.trim();
    const word2 = word2Input.value.trim();
    const buttonCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    //prevents the user to add empty words
    if (word1 === "" || word2 === "") {
        alert("Please enter a word in both fields!");
        return;
    }

   const wordEntry = {
        word1: word1,
        word2: word2
    };
    
    vocabularyList.push(wordEntry);

    const row = document.createElement("tr");
    const cell1 = document.createElement("td");
    const cell2 = document.createElement("td");
    buttonCell.appendChild(editButton);
    buttonCell.appendChild(deleteButton);

    cell1.textContent = word1;
    cell2.textContent = word2;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(buttonCell);
    

    wordTableBody.appendChild(row);

    //clears the input fields after adding a word
    word1Input.value = "";
    word2Input.value = "";

    deleteButton.addEventListener("click", function() {

        const index = vocabularyList.indexOf(wordEntry);

        if (index > -1) {
            vocabularyList.splice(index, 1);
        }

        row.remove();

});

editButton.addEventListener("click", function() {

    let currentEditingRow = null;
   currentEditingRow = row;

   const editWord1 = document.getElementById("editWord1");
   const editWord2 = document.getElementById("editWord2");

   editWord1.value = cell1.textContent;
   editWord2.value = cell2.textContent;

    EditMenu.classList.remove('hidden');

    //event for the save button in the edit menu
    document.getElementById("SaveEdit").onclick = function() {

        const newWord1 = editWord1.value.trim();
        const newWord2 = editWord2.value.trim();

        //prevents the user to save empty words
        if (newWord1 === "" || newWord2 === "") {
           alert("Please enter a word in both fields!");
          return;
     }

     //array update
     wordEntry.word1 = newWord1;
     wordEntry.word2 = newWord2;

     //table update
     currentEditingRow.cells[0].textContent = newWord1;
     currentEditingRow.cells[1].textContent = newWord2;

     EditMenu.classList.add('hidden');
     currentEditingRow = null;

    }

    //event for the cancel button in the edit menu
    document.getElementById("CancelEdit").onclick = function() {

        editWord1.value = "";
        editWord2.value = "";

        EditMenu.classList.add('hidden');
        currentEditingRow = null;
    }

  

});

});

Next3Button.addEventListener("click", function() {

    if (EditMenu.classList.contains('hidden') === false) {
        alert("Please finish editing the word before proceeding!");
        return;
    }

    if (wordTableBody.children.length === 0) {
        alert("Please add at least one word pair to your list before proceeding!");
        return;
    }

    function loadReviewTable() {

        const reviewTableBody = document.getElementById("reviewTable");
        reviewTableBody.innerHTML = "";

        for (let i = 0; i < vocabularyList.length; i++) {

            const row = document.createElement("tr");

            const cell1 = document.createElement("td");
            const cell2 = document.createElement("td");

            cell1.textContent = vocabularyList[i].word1;
            cell2.textContent = vocabularyList[i].word2;

            row.appendChild(cell1);
            row.appendChild(cell2);

            reviewTableBody.appendChild(row);
        }


    }

    loadReviewTable();

    CreateListStep3.classList.add('hidden');
    Confirmation.classList.remove('hidden');

});

Return4.addEventListener("click", function() {

    const reviewTableBody = document.getElementById("reviewTable");
    reviewTableBody.innerHTML = "";

    Confirmation.classList.add('hidden');
    CreateListStep3.classList.remove('hidden');

});

Finish.addEventListener("click", function() {

    let allLists = JSON.parse(localStorage.getItem("allLists")) || [];

    let finalListName = currentListName;
    let counter = 2;

    while (allLists.some(list => list.name === finalListName)) {
        finalListName = currentListName + " (" + counter + ")";
        counter++;
    }

    const CompleteList = {
        name: finalListName,
        language1: currentLanguage1,
        language2: currentLanguage2,
        vocabulary: vocabularyList
    };

    allLists.push(CompleteList);

    localStorage.setItem(
        "allLists", JSON.stringify(allLists)
    )

    FinishMenu.classList.remove('hidden');
    Confirmation.classList.add('hidden');

    if (finalListName !== currentListName) {
        alert("A list with the name '" + currentListName + "' already exists. Your list has been saved as '" + finalListName + "'.");
    }
});

}








//script for loading the lists from local storage and displaying them

const ListMenu = document.getElementById("ListMenu");
if (ListMenu) {

const HomeButton = document.getElementById("BackToMain");

HomeButton.onclick = function() {

   window.open('../index.html', '_self');

}

function loadMyLists() {

    const container = document.getElementById("ListContainer");
    const ViewMenu = document.getElementById("ViewMenu");
    const MyListsAddMenu = document.getElementById("MyListsAddMenu");
    const ExportButton = document.getElementById("ExportButton");
    const ImportInput = document.getElementById("ImportInput");
    container.innerHTML = ""

    const allLists = JSON.parse(localStorage.getItem("allLists")) || [];

    if (allLists.length === 0) {
        container.textContent = "You have no lists yet. Create your first list by clicking the 'Create List' button!";
        const createListButton = document.createElement("button");
        createListButton.textContent = "Create List";
        createListButton.onclick = function() {
            window.open('../sub-html/CreateList.html', '_self');
        }
        container.appendChild(createListButton);
    }

    ExportButton.onclick = function() {

        const json = JSON.stringify(allLists, null, 4);
                
        const blob = new Blob([json], {
            type: "application/json"
        })

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "YourLists_VoQbas.json";

        a.click();

        URL.revokeObjectURL(url);

    }

    ImportInput.addEventListener("change", function() {

        const file = ImportInput.files[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {

            const importedLists = JSON.parse(reader.result);

            let listToAdd = [];

            if (Array.isArray(importedLists)) {
                listToAdd = importedLists;
            }
            else {
                listToAdd = [importedLists];
            }

            const combinedList = allLists.concat(listToAdd);
            localStorage.setItem("allLists", JSON.stringify(combinedList));

            alert("Succesfully imported " + file.name + "! The page will reload itself now.");
        }

        reader.readAsText(file);
        location.reload();

    })

        for (let i = 0; i < allLists.length; i++) {
            const list = allLists[i];

            const div = document.createElement("div");
            div.className = "listItem";
            let pairForm = "";

            if (list.vocabulary.length == 1) {
                pairForm = "pair";
            }
                else {
                    pairForm = "pairs";
            }

            let longName1;
            let longName2;

            const shortlanguage1 = list.language1;
            const shortlanguage2 = list.language2;

            let languageSelectionJSON = [];

            async function loadLanguageNames() {
                const response = await fetch(getAssetUrl('assets/LanguageSelection.json'));
                languageSelectionJSON = await response.json();
            }

            await loadLanguageNames();

            const foundLanguage1 = languageSelectionJSON.find(
                lang => lang.code === shortlanguage1
            );
            const foundLanguage2 = languageSelectionJSON.find(
                lang => lang.code === shortlanguage2
            );

            longName1 = foundLanguage1 ? foundLanguage1.name : shortlanguage1;
            longName2 = foundLanguage2 ? foundLanguage2.name : shortlanguage2;
            
            const viewButton = document.createElement("button");
            viewButton.textContent = "View";
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            const SingleExportButton = document.createElement("button");
            SingleExportButton.textContent = "Export List";

            div.innerHTML = `
            <h3>${list.name}</h3>
            <p>${longName1} & ${longName2}</p>
            <p>${list.vocabulary.length} word ${pairForm}</p>
            `;

            container.appendChild(div);
            div.appendChild(viewButton);
            div.appendChild(deleteButton);
            div.appendChild(SingleExportButton);

            SingleExportButton.onclick = function() {

                const json = JSON.stringify(list, null, 4);
                
                const blob = new Blob([json], {
                    type: "application/json"
                })

                const url = URL.createObjectURL(blob);

                const a = document.createElement("a");
                a.href = url;
                a.download = list.name + "_VoQbas.json";

                a.click();

                URL.revokeObjectURL(url);

            }

            deleteButton.addEventListener("click", function() {

                const answer = confirm("Are you sure you want to delete '" + list.name + "'? This action cannot be undone.");

                if (!answer) {
                    return;
                }

                allLists.splice(i, 1);
                localStorage.setItem("allLists", JSON.stringify(allLists));
                loadMyLists();

            });

            viewButton.addEventListener("click", function() {

                const viewTitle = document.getElementById("ViewListName");
                const viewTable = document.getElementById("ViewTable");

                console.log(document.getElementById("ViewListName"));
                console.log(document.getElementById("ViewTable"));

                viewTitle.textContent = list.name;
                viewTable.innerHTML = "";

                const backButton = document.getElementById("BackToMyLists");
                backButton.onclick = function() {

                    const EditNameMenu = document.getElementById("MyListEditNameMenu");
                    const NameInput = document.getElementById("MyEditListNameInput");
                    const ListEditMenu = document.getElementById("MyListEditMenu");
                    const MyEditWord1 = document.getElementById("MyEditWord1");
                    const MyEditWord2 = document.getElementById("MyEditWord2");
                    const MyAddWord1 = document.getElementById("MyAddWord1");
                    const MyAddWord2 = document.getElementById("MyAddWord2");

                    MyAddWord1.value = "";
                    MyAddWord2.value = "";
                    MyEditWord1.value = "";
                    MyEditWord2.value = "";
                    NameInput.value = "";
                    ListEditMenu.classList.add('hidden');
                    EditNameMenu.classList.add('hidden');
                    MyListsAddMenu.classList.add('hidden');
                    ViewMenu.classList.add('hidden');
                    ListMenu.classList.remove('hidden');

                    viewTitle.textContent = "";
                    viewTable.innerHTML = "";

                    container.innerHTML = "";

                    loadMyLists();

                };

                const editListName = document.getElementById("EditMyListName");
                editListName.onclick = function() {

                    let newListName = "";

                    const EditNameMenu = document.getElementById("MyListEditNameMenu");
                    const NameInput = document.getElementById("MyEditListNameInput");
                    const SaveNameButton = document.getElementById("MySaveListNameEdit");
                    const CancelNameButton = document.getElementById("MyCancelListNameEdit");

                    EditNameMenu.classList.remove('hidden');

                    CancelNameButton.onclick = function() {

                        EditNameMenu.classList.add('hidden');
                        NameInput.value = "";

                    }

                    SaveNameButton.onclick = function() {

                        newListName = NameInput.value;

                        if (newListName === "") {
                            alert("Please enter a name for your list!");
                            return;
                        }

                        list.name = newListName;
                        localStorage.setItem("allLists", JSON.stringify(allLists));
                        viewTitle.textContent = newListName;
                        EditNameMenu.classList.add('hidden');
                        NameInput.value = "";

                    }
                }
                
                function ShowList() {
                for (let j = 0; j < list.vocabulary.length; j++) {

                    const row = document.createElement("tr");
                    const cell1 = document.createElement("td");
                    const cell2 = document.createElement("td");
                    const editButton = document.createElement("button");
                    const deleteButton = document.createElement("button");

                    cell1.textContent = list.vocabulary[j].word1;
                    cell2.textContent = list.vocabulary[j].word2;
                    editButton.textContent = "Edit";
                    deleteButton.textContent = "Delete";

                    row.appendChild(cell1);
                    row.appendChild(cell2);
                    row.appendChild(editButton);
                    row.appendChild(deleteButton);
                    viewTable.appendChild(row);

                    deleteButton.onclick = function() {

                        list.vocabulary.splice(j, 1);
                        localStorage.setItem("allLists", JSON.stringify(allLists));

                        viewTable.innerHTML = "";
                        ShowList();
                        return;

                    }

                    editButton.addEventListener("click", async function() {

                        const ListEditMenu = document.getElementById("MyListEditMenu");
                        const MyEditWord1 = document.getElementById("MyEditWord1");
                        const MyEditWord2 = document.getElementById("MyEditWord2");
                        const SaveMyEdit = document.getElementById("MySaveEdit");
                        const CancelMyEdit = document.getElementById("MyCancelEdit");
                        const currentVocabulary = list.vocabulary[j];

                        let longEditName1;
                        let longEditName2;

                        const shortlanguageEdit1 = list.language1;
                        const shortlanguageEdit2 = list.language2;

                        let languageSelectionEditJSON = [];

                        async function loadEditLanguageNames() {
                            const response = await fetch(getAssetUrl('assets/LanguageSelection.json'));
                            languageSelectionEditJSON = await response.json();
                        }

                        await loadEditLanguageNames();

                        const foundLanguageEdit1 = languageSelectionEditJSON.find(
                            lang => lang.code === shortlanguageEdit1
                        );
                        const foundLanguageEdit2 = languageSelectionEditJSON.find(
                            lang => lang.code === shortlanguageEdit2
                        );

                        longEditName1 = foundLanguageEdit1 ? foundLanguageEdit1.name : shortlanguageEdit1;
                        longEditName2 = foundLanguageEdit2 ? foundLanguageEdit2.name : shortlanguageEdit2;
                      
                        MyEditWord1.placeholder = "Edit word in " + longEditName1;
                        MyEditWord2.placeholder = "Edit word in " + longEditName2;

                        let MyFinalWord1 = "";
                        let MyFinalWord2 = "";

                        MyEditWord1.value = cell1.textContent;
                        MyEditWord2.value = cell2.textContent;

                        ListEditMenu.classList.remove('hidden');

                        CancelMyEdit.onclick = function() {

                            MyEditWord1.value = "";
                            MyEditWord2.value = "";
                            MyEditWord1.placeholder = "";
                            MyEditWord2.placeholder = "";

                            ListEditMenu.classList.add('hidden');

                        }

                        SaveMyEdit.onclick = function() {

                            MyFinalWord1 = MyEditWord1.value.trim();
                            MyFinalWord2 = MyEditWord2.value.trim();

                            if (MyFinalWord1 === "" || MyFinalWord2 === "") {
                                alert("Please enter a word in both fields!");
                                return;
                            }

                            currentVocabulary.word1 = MyFinalWord1;
                            currentVocabulary.word2 = MyFinalWord2;

                            localStorage.setItem("allLists", JSON.stringify(allLists));

                            cell1.textContent = MyFinalWord1;
                            cell2.textContent = MyFinalWord2;

                            ListEditMenu.classList.add('hidden');

                            MyEditWord1.value = "";
                            MyEditWord2.value = "";
                            MyEditWord1.placeholder = "";
                            MyEditWord2.placeholder = "";

                        }
                    }
                   
                
                );

                }}

                const AddNewWord = document.getElementById("AddNewWord");
                AddNewWord.onclick = function() {

                    const MyAddWord1 = document.getElementById("MyAddWord1");
                    const MyAddWord2 = document.getElementById("MyAddWord2");
                    const MySaveAdd = document.getElementById("MySaveAdd");
                    const MyCancelAdd = document.getElementById("MyCancelAdd");

                    MyAddWord1.placeholder = "Add Word in " + longName1;
                    MyAddWord2.placeholder = "Add Word in " + longName2;

                    MySaveAdd.onclick = function() {

                        MyListsAddMenu.classList.add('hidden');

                        const AddedWord1 = MyAddWord1.value.trim();
                        const AddedWord2 = MyAddWord2.value.trim();

                        if (AddedWord1 === "" || AddedWord2 === "") {
                            alert("Please enter a word in both fields!");
                            return;
                        }

                        list.vocabulary.push({ word1: AddedWord1, word2: AddedWord2});
                        localStorage.setItem("allLists", JSON.stringify(allLists));

                        viewTable.innerHTML = "";
                        ShowList();

                        MyAddWord1.value = "";
                        MyAddWord2.value = "";

                    }

                    MyCancelAdd.onclick = function() {

                        MyListsAddMenu.classList.add('hidden');

                        MyAddWord1.value = "";
                        MyAddWord2.value = "";

                    }

                    MyListsAddMenu.classList.remove('hidden');

                }

                ShowList();
            
                ViewMenu.classList.remove('hidden');
                ListMenu.classList.add('hidden');

            });

        }
    }

loadMyLists();

}








//VocabularyChecker.html script

const CheckerMenu = document.getElementById("VocabularyCheckMenu");
if (CheckerMenu) {

async function loadMyListsChecker() {

    const container = document.getElementById("VocabularyChecklistContainer");
    container.innerHTML = ""
    const VocabularyCheckMenu = document.getElementById("VocabularyCheckMenu");

    const allLists = JSON.parse(localStorage.getItem("allLists")) || [];

    if (allLists.length === 0) {
        container.textContent = "You have no lists yet. Create your first list by clicking the 'Create List' button!";
        const createListButton = document.createElement("button");
        createListButton.textContent = "Create List";
        createListButton.onclick = function() {
            window.open('../sub-html/CreateList.html', '_self');
        }
        container.appendChild(createListButton);
        return;
    }
    
     if (allLists.length != 0) {

                const ListOpionsButton = document.createElement("button");
                ListOpionsButton.textContent = "List Options";
                CheckerMenu.appendChild(ListOpionsButton);

                 ListOpionsButton.addEventListener("click", function() {

                window.open('../sub-html/MyLists.html', '_self');

              });

            }

        for (let i = 0; i < allLists.length; i++) {
            const list = allLists[i];

            const div = document.createElement("div");
            div.className = "listItem";
            let pairForm = "";

            if (list.vocabulary.length == 1) {
                pairForm = "pair";
            }
                else {
                    pairForm = "pairs";
            }
            
            const useButton = document.createElement("button");
            useButton.textContent = "Use list";

            const shortlanguage1 = list.language1;
            const shortlanguage2 = list.language2;

            let FinalSelectedOutput = "";

            let longlanguage1 = "";
            let longlanguage2 = "";

            let WrongWords = [];

            let languageSelectionJSON = [];

            async function loadLanguageNames() {
                const response = await fetch(getAssetUrl('assets/LanguageSelection.json'));
                languageSelectionJSON = await response.json();
            }

            await loadLanguageNames();

            const foundLanguage1 = languageSelectionJSON.find(
                lang => lang.code === shortlanguage1
            );
            const foundLanguage2 = languageSelectionJSON.find(
                lang => lang.code === shortlanguage2
            );

            longlanguage1 = foundLanguage1 ? foundLanguage1.name : shortlanguage1;
            longlanguage2 = foundLanguage2 ? foundLanguage2.name : shortlanguage2;

            div.innerHTML = `
            <h3>${list.name}</h3>
            <p>${longlanguage1} and ${longlanguage2}</p>
            <p>${list.vocabulary.length} word ${pairForm}</p>
            `;

            container.appendChild(div);
            div.appendChild(useButton);

            useButton.addEventListener("click", async function() { 

              const VocabularyCheckDiv = document.getElementById("VocabularyCheck");
              const VocabularyCheckSelectionDiv = document.getElementById("VocabularyCheckSelection");
              const VocabularyQuizDiv = document.getElementById("VocabularyQuiz");
              const SelectionConfirmDiv = document.getElementById("SelectionConfirm");
              const CorrectWrongDiv = document.getElementById("CorrectWrong");
              const ResultsDiv = document.getElementById("Results");
              const RefreshRoundDiv = document.getElementById("RefreshRoundPrompt");

              const OutputLanguage1 = document.getElementById("LanguageOutput1");
              const OutputLanguage2 = document.getElementById("LanguageOutput2");
              const Back1 = document.getElementById("Back1");
              const QuestionAnswer = document.getElementById("QuestionAnswer");
              const StartRefreshRound = document.getElementById("StartRefreshRound");
              const CancelRefreshRound = document.getElementById("CancelRefreshRound");

              OutputLanguage1.textContent = longlanguage1 + " → " + longlanguage2;
              OutputLanguage2.textContent = longlanguage2 + " → " + longlanguage1;
              
              VocabularyCheckMenu.classList.add('hidden');
              VocabularyCheckDiv.classList.remove('hidden');
              VocabularyCheckSelectionDiv.classList.remove('hidden');

              Back1.onclick = function() {

                VocabularyCheckDiv.classList.add('hidden');
                VocabularyCheckSelectionDiv.classList.add('hidden');
                VocabularyCheckMenu.classList.remove('hidden');

                OutputLanguage1.textContent = "";
                OutputLanguage2.textContent = "";

                longlanguage1 = "";
                longlanguage2 = "";

              }

             function startQuiz(shuffledVocabulary) {
                
                SelectionConfirmDiv.classList.add('hidden');
                VocabularyQuizDiv.classList.remove('hidden');

                WrongWords = [];

                 const FirstWordText = document.getElementById("QuestionWord");
                 const QuestionAnswer = document.getElementById("QuestionAnswer");
                 const EnterQuestion = document.getElementById("EnterQuestion");
                 const QuestionResultBox = document.getElementById("CorrectWrongResult");
                 const CorrectWrongNext = document.getElementById("CorrectWrongNext");
                 const CancelButton = document.getElementById("CancelQuiz");
                 const RefreshRoundButton = document.getElementById("RefreshRoundButton");

                 let QuestionIndex = 0;
                 let CorrectWord = "";
                 let End = false;

                function DecideShowQeustion() {
                if (FinalSelectedOutput === 1) {

                    function ShowQuestion () {

                        FirstWordText.textContent = shuffledVocabulary[QuestionIndex].word1;
                        QuestionAnswer.placeholder = "Translate " + shuffledVocabulary[QuestionIndex].word1 + "!";
                        if (EnterQuestion.classList.contains('hidden')) {
                            EnterQuestion.classList.remove('hidden');
                        }
                        return shuffledVocabulary[QuestionIndex].word2;

                    }

                    CorrectWord = ShowQuestion();

                }
                
                else if (FinalSelectedOutput === 2) {

                    function ShowQuestion () {

                        FirstWordText.textContent = shuffledVocabulary[QuestionIndex].word2;
                        QuestionAnswer.placeholder = "Translate " + shuffledVocabulary[QuestionIndex].word2 + "!";
                         if (EnterQuestion.classList.contains('hidden')) {
                            EnterQuestion.classList.remove('hidden');
                        }
                        return shuffledVocabulary[QuestionIndex].word1;

                    }

                    CorrectWord = ShowQuestion();

                }
            }

                DecideShowQeustion();
                console.log(CorrectWord);

                CancelButton.onclick = function() {

                    const answer = confirm("Are you sure you want to End the Quiz? All progress will be lost.");

                    if (answer) {
                       location.reload();
                    }

                };

                EnterQuestion.onclick = function() {    
                    
                    EnterQuestion.classList.add('hidden');
                    const EnteredWord = QuestionAnswer.value;

                    if (QuestionIndex + 1 === shuffledVocabulary.length) {
                        End = true;
                        CorrectWrongNext.textContent = "Finish!";
                    }
                    
                    if (EnteredWord.toLowerCase() === CorrectWord.toLowerCase()) {

                        QuestionAnswer.value = "";
                        QuestionResultBox.textContent = "Correct! " + (QuestionIndex + 1) + "/" + shuffledVocabulary.length;
                        CorrectWrongDiv.classList.remove('hidden');

                    }
                    else {

                        QuestionAnswer.value = "";
                        QuestionResultBox.textContent = "Incorrect! The word was " + CorrectWord + ". " + (QuestionIndex + 1) + "/" + shuffledVocabulary.length;
                        WrongWords.push(shuffledVocabulary[QuestionIndex]);
                        CorrectWrongDiv.classList.remove('hidden');

                    }

                    CorrectWrongNext.onclick = function() {

                        CorrectWrongDiv.classList.add('hidden');

                        if (End === true) {

                            const ResultsText = document.getElementById("ResultsText");
                            const WrongWordsText = document.getElementById("WrongWordsText");
                            const ResultsContainer = document.getElementById("ResultsContainer");
                            const ResultPrecentText = document.getElementById("ResultPrecent");
                            const RightWords = document.getElementById("AllRightWordsText");
                            const EndQuizButton = document.getElementById("EndQuiz");
                            let RefreshPossible = false
                            const ActualPercentage = ((shuffledVocabulary.length - WrongWords.length) / shuffledVocabulary.length) * 100;

                            if (ActualPercentage === 100) {
                                ResultsText.textContent = "You've done an amazing job!";
                            }
                            else if (ActualPercentage >= 75 && ActualPercentage != 100) {
                                ResultsText.textContent = "Good job! You knew most of the words.";
                            }
                            else if (ActualPercentage >= 50 && ActualPercentage < 75) {
                                ResultsText.textContent = "You did pretty well but you can surely do better!";
                            }
                            else if (ActualPercentage >= 25 && ActualPercentage < 50) {
                                ResultsText.textContent = "Your results might not be the best but I believe you can do better.";
                            }
                            else if (ActualPercentage < 25) {
                                ResultsText.textContent = "All it takes is just a bit more of learning!";
                            }

                            ResultPrecentText.textContent = "You knew " + ActualPercentage + "% of the words!"

                            if (WrongWords.length != 0) {   

                                WrongWordsText.classList.remove('hidden');

                                for (let i = 0; i < WrongWords.length; i++) {

                                    const CurrentWord = WrongWords[i];
                                    const WrongText = document.createElement("p");

                                    WrongText.textContent = CurrentWord.word1 + " -> " + CurrentWord.word2;
                                    ResultsContainer.appendChild(WrongText);
                                    console.log(WrongWords);

                                }

                                RefreshPossible = true;
                                RefreshRoundButton.classList.remove('hidden');
                                //Refresh Round still not functional without breaking the whole site D:

                                RefreshRoundButton.onclick = function() {

                                    ResultsDiv.classList.add('hidden');
                                    RefreshRoundDiv.classList.remove('hidden');

                                    QuestionIndex = 0;
                                    CorrectWord = "";
                                    End = false;

                                    ResultsContainer.innerHTML = "";

                                    ResultsText.textContent = "Refresh Round!";
                                    RefreshRoundButton.classList.add('hidden');

                                }

                            }
                            else {

                                RightWords.classList.remove('hidden');

                            }

                            EndQuizButton.onclick = function() {

                                if (RefreshPossible === true) {

                                    const answer = confirm("You can still make a refresh round, do you still want to end the Quiz?");
                                    if (answer) {
                                        location.reload();
                                    }

                                }

                                if (RefreshPossible === false) {
                                    location.reload();
                                }

                            }

                            VocabularyQuizDiv.classList.add('hidden');
                            ResultsDiv.classList.remove('hidden');

                        }
                        
                        else {

                        QuestionIndex++;
                        console.log(QuestionIndex);
                        DecideShowQeustion();

                        }


                    }

                }





            }

             function shuffleVocabularies(SelectedList) {

                      // make a shallow copy of the vocabulary then shuffle it
                      const vocabulary = SelectedList.slice();

                      // shuffle
                      for (let i = vocabulary.length - 1; i > 0; i--) {
                            const j = Math.floor(Math.random() * (i + 1));
                            [vocabulary[i], vocabulary[j]] = [vocabulary[j], vocabulary[i]];
                      }

                      // shuffledVocabulary is now a simple array of vocabulary entries in random order
                      const shuffledVocabulary = vocabulary;

                      startQuiz(shuffledVocabulary)
                  }
                
                StartRefreshRound.onclick = function() {

                    const CorrectWrongNext = document.getElementById("CorrectWrongNext");
                    CorrectWrongNext.textContent = "Next!";

                    shuffleVocabularies(WrongWords);
                    RefreshRoundDiv.classList.add('hidden');

                }

                CancelRefreshRound.onclick = function() {

                    const answer = confirm("This will end the Quiz, do you still want to continue?");
                    if (answer) {
                        location.reload();
                    }

                }
                 

              function MoveToConfirm(SelectedOutput) {

                const ConfirmPrompt = document.getElementById("ConfirmPrompt");
                const ConfirmPromptYes = document.getElementById("ConfirmPromptYes");
                const ConfirmPromptNo = document.getElementById("ConfirmPromptNo");

                if (SelectedOutput === 1) {
                    ConfirmPrompt.textContent = "Are you sure you want to start the vocabulary check with " + longlanguage1 + "→" + longlanguage2 + "?";
                }
               else if (SelectedOutput === 2) {
                    ConfirmPrompt.textContent = "Are you sure you want to start the vocabulary check with " + longlanguage2 + "→" + longlanguage1 + "?";
                }
                else {
                    alert("An error occurred. Please try again.");
                }

                FinalSelectedOutput = SelectedOutput;

                VocabularyCheckSelectionDiv.classList.add('hidden');
                SelectionConfirmDiv.classList.remove('hidden');

                ConfirmPromptYes.onclick = function() {
                    shuffleVocabularies(list.vocabulary);
                };

                ConfirmPromptNo.onclick = function() {
                    SelectionConfirmDiv.classList.add('hidden');
                    VocabularyCheckSelectionDiv.classList.remove('hidden');

                    FinalSelectedOutput = "";
                    ConfirmPrompt.textContent = "";
                };
              }

              OutputLanguage1.onclick = function() {

                MoveToConfirm(1);

              }

              OutputLanguage2.onclick = function() {

                MoveToConfirm(2);

              }

            });

        }
    }

loadMyListsChecker();

const VocabularyCheckHome = document.getElementById("VocabularyCheckerHome");
const VocabularyCheckMenu = document.getElementById("VocabularyCheckMenu");
const Results = document.getElementById("Results");

VocabularyCheckHome.onclick = function() {

    if (VocabularyCheckMenu.classList.contains('hidden') && Results.classList.contains('hidden')) {

        const answer = confirm("Are you sure you want to go back to the main menu? Changes won't be saved!");
        if (!answer) {
            return;
        }

    }

    window.open('../index.html', '_self');

}

}

//Hi, I'm Lucas and I'm Hannes we know each other
