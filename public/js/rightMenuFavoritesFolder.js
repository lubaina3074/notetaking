


document.addEventListener('DOMContentLoaded', () => {
    let menuVisible = false;
    const customMenu = document.getElementById('right-menu-favorites-folder-options');

document.querySelectorAll('.folder-item').forEach(folderItem => {
    folderItem.addEventListener('contextmenu', function (event) {
        event.preventDefault();
        customMenu.setAttribute('data-target-folder-id', folderItem.dataset.folderId);

        customMenu.style.top = event.pageY + 5+ 'px';
        customMenu.style.left = event.pageX + 'px';
        customMenu.style.display = 'block';
        menuVisible = true;
    });
});

document.addEventListener('mousedown', function (event) {
    if (menuVisible && event.button === 0 && !customMenu.contains(event.target)) {
        customMenu.style.display = "none";
        customMenu.removeAttribute('data-target-folder-id');
        menuVisible = false;
    };
});

document.getElementById('delete-folder').addEventListener('click', async function() {
    const currentFolderId = customMenu.getAttribute('data-target-folder-id');
    if(!currentFolderId) return;

    const sure = confirm("Are you sure you want to delete?");
    if (!sure) return;
    customMenu.style.display = "none";

    const response = await fetch(`/notes/delete-folder/${currentFolderId}`, {
        method: 'DELETE',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
    })

    const data = await response.json();
    if (data.success) {
        alert('Folder has been deleted!');
        const folderElement = document.querySelector(`[data-folder-id="${currentFolderId}"]`);
        folderElement.closest('li').remove();
    } else {
        alert('Folder could not be deleted');
    }
});

document.getElementById('rename-folder').addEventListener('click', async function() {
    const currentFolderId = customMenu.getAttribute('data-target-folder-id');
    if (!currentFolderId) return;
    customMenu.style.display = "none";
    const newFolderName = prompt('Enter the new folder name:');
    if (!newFolderName) return;

    const response = await fetch('/notes/rename-folder', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({folderId: currentFolderId, newFolderName: newFolderName}),
    })
    const data = await response.json();

    if (data.success) {
        alert("Folder has been renamed");
        const folderElement = document.querySelector(`[data-folder-id="${currentFolderId}"]`);
        if(folderElement) {
            const folderName = document.querySelector(".folder-name");
            if (folderName) folderName.textContent = newFolderName;
        }
    } else {
        alert("Error in renaming folder");
    }
});

document.getElementById('remove-folder-from-favorites').addEventListener('click', async function() {
    const currentFolderId = customMenu.getAttribute('data-target-folder-id');
    if (!currentFolderId) return;
    customMenu.style.display = "none";

    const response = await fetch('/notes/remove-folder-from-favorites', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({folderId: currentFolderId}),
    });

    const data = await response.json();
    if (data.success) {
        alert('Folder has been removed from favorites');
        const folderElement = document.querySelector(`[data-folder-id="${currentFolderId}"]`);
        folderElement.closest('li').remove();
    } else 
    {
        alert('Error removing folder from favorites');
    }
});

document.getElementById('download-folder').addEventListener('click', async function() {
    const folderId = customMenu.getAttribute('data-target-folder-id');
    if (!folderId) return;
    customMenu.style.display = "none";
    window.location.href = `/notes/download-folder/${folderId}`;
    })

    document.getElementById('favorite-folder').addEventListener('click', async function() {
        const folderId = customMenu.getAttribute('data-target-folder-id');
        if (!folderId) return;

        const response = await fetch('/notes/favorite-folder', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({folderId: folderId}),
        });

        const data = await response.json();

        if(data.success) {
            alert('Folder has been added to favorites');
        } else {
            alert('Error adding folder to favorites');
        }
    });


});


